import { useState, useEffect, useRef, useCallback } from 'react';
import { APT_GROUPS } from '../data/aptData';
import { COUNTRY_MAP, TARGET_COUNTRIES, SOURCE_COUNTRY_CODES } from '../data/countryData';

const ATTACK_TYPES = [
  'LLM Spearphishing',
  'AI Malware',
  'Deepfake Vishing',
  'Ransomware',
  'Data Exfiltration',
  'AI Zero-Day',
  'Supply Chain',
  'Credential Stuffing',
  'AI DDoS',
  'Neural C2',
];

function weightedRandomAPT(filterAPTs) {
  const pool = filterAPTs.length > 0
    ? APT_GROUPS.filter(a => filterAPTs.includes(a.id))
    : APT_GROUPS;
  if (!pool.length) return APT_GROUPS[0];

  const total = pool.reduce((sum, a) => sum + a.activityLevel, 0);
  let r = Math.random() * total;
  for (const apt of pool) {
    r -= apt.activityLevel;
    if (r <= 0) return apt;
  }
  return pool[pool.length - 1];
}

function generateAttack(filterCountries, filterAPTs) {
  const apt = weightedRandomAPT(filterAPTs);
  const sourceCode = SOURCE_COUNTRY_CODES[apt.id] || 'XX';
  const source = COUNTRY_MAP[sourceCode];

  const availableTargets = filterCountries.length > 0
    ? TARGET_COUNTRIES.filter(c => filterCountries.includes(c.code))
    : TARGET_COUNTRIES;

  const validTargets = availableTargets.filter(c => c.code !== sourceCode);
  if (!validTargets.length) return null;

  const target = validTargets[Math.floor(Math.random() * validTargets.length)];

  if (!source || source.lat === 0 || !target) return null;

  const type = ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)];
  const duration = 3.5 + Math.random() * 2.5;

  return {
    id: `atk-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    timestamp: Date.now(),
    from: source,
    to: target,
    apt,
    type,
    severity: apt.severity,
    color: apt.color,
    duration,
  };
}

export function useAttackSimulation({ isPaused = false, filterCountries = [], filterAPTs = [] } = {}) {
  const [attacks, setAttacks] = useState([]);
  const [attackLog, setAttackLog] = useState([]);
  const [countryStats, setCountryStats] = useState({});
  const [aptStats, setAptStats] = useState({});
  const [totalAttacks, setTotalAttacks] = useState(0);
  const [attacksPerMinute, setAttacksPerMinute] = useState(0);
  const [attackTrend, setAttackTrend] = useState('stable');

  const timerRef = useRef(null);
  const recentTimestamps = useRef([]);
  const prevApmRef = useRef(0);

  const spawnAttack = useCallback(() => {
    const attack = generateAttack(filterCountries, filterAPTs);
    if (!attack) return;

    const now = Date.now();
    recentTimestamps.current.push(now);

    setAttacks(prev => [...prev, attack]);

    setTimeout(() => {
      setAttacks(prev => prev.filter(a => a.id !== attack.id));
    }, (attack.duration + 1) * 1000);

    setAttackLog(prev => [attack, ...prev].slice(0, 1000));

    setCountryStats(prev => ({
      ...prev,
      [attack.to.code]: {
        name: attack.to.name,
        count: ((prev[attack.to.code]?.count) || 0) + 1,
      },
    }));

    setAptStats(prev => ({
      ...prev,
      [attack.apt.id]: ((prev[attack.apt.id]) || 0) + 1,
    }));

    setTotalAttacks(prev => prev + 1);
  }, [filterCountries, filterAPTs]);

  useEffect(() => {
    if (isPaused) {
      clearTimeout(timerRef.current);
      return;
    }

    const schedule = () => {
      const delay = 400 + Math.random() * 1200;
      timerRef.current = setTimeout(() => {
        spawnAttack();
        schedule();
      }, delay);
    };

    schedule();
    return () => clearTimeout(timerRef.current);
  }, [isPaused, spawnAttack]);

  useEffect(() => {
    const interval = setInterval(() => {
      const oneMinuteAgo = Date.now() - 60000;
      recentTimestamps.current = recentTimestamps.current.filter(t => t > oneMinuteAgo);
      const apm = recentTimestamps.current.length;
      setAttacksPerMinute(apm);

      const prev = prevApmRef.current;
      if (apm > prev + 3) setAttackTrend('rising');
      else if (apm < prev - 3) setAttackTrend('falling');
      else setAttackTrend('stable');
      prevApmRef.current = apm;
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return { attacks, attackLog, countryStats, aptStats, totalAttacks, attacksPerMinute, attackTrend };
}
