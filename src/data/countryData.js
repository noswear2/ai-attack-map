export const COUNTRIES = [
  { code: 'US', name: 'United States', lat: 37.1, lng: -95.7, isTarget: true, isSource: false },
  { code: 'RU', name: 'Russia', lat: 61.5, lng: 105.3, isTarget: false, isSource: true },
  { code: 'CN', name: 'China', lat: 35.9, lng: 104.2, isTarget: false, isSource: true },
  { code: 'DE', name: 'Germany', lat: 51.2, lng: 10.5, isTarget: true, isSource: false },
  { code: 'GB', name: 'United Kingdom', lat: 55.4, lng: -3.4, isTarget: true, isSource: false },
  { code: 'FR', name: 'France', lat: 46.2, lng: 2.2, isTarget: true, isSource: false },
  { code: 'JP', name: 'Japan', lat: 36.2, lng: 138.3, isTarget: true, isSource: false },
  { code: 'KR', name: 'South Korea', lat: 35.9, lng: 127.8, isTarget: true, isSource: false },
  { code: 'KP', name: 'North Korea', lat: 40.3, lng: 127.5, isTarget: false, isSource: true },
  { code: 'IR', name: 'Iran', lat: 32.4, lng: 53.7, isTarget: false, isSource: true },
  { code: 'UA', name: 'Ukraine', lat: 48.4, lng: 31.2, isTarget: true, isSource: false },
  { code: 'IL', name: 'Israel', lat: 31.0, lng: 34.9, isTarget: true, isSource: false },
  { code: 'IN', name: 'India', lat: 20.6, lng: 78.9, isTarget: true, isSource: false },
  { code: 'BR', name: 'Brazil', lat: -14.2, lng: -51.9, isTarget: true, isSource: false },
  { code: 'AU', name: 'Australia', lat: -25.3, lng: 133.8, isTarget: true, isSource: false },
  { code: 'CA', name: 'Canada', lat: 56.1, lng: -106.3, isTarget: true, isSource: false },
  { code: 'SG', name: 'Singapore', lat: 1.4, lng: 103.8, isTarget: true, isSource: false },
  { code: 'NL', name: 'Netherlands', lat: 52.1, lng: 5.3, isTarget: true, isSource: false },
  { code: 'SE', name: 'Sweden', lat: 60.1, lng: 18.6, isTarget: true, isSource: false },
  { code: 'PL', name: 'Poland', lat: 51.9, lng: 19.1, isTarget: true, isSource: false },
  { code: 'TR', name: 'Turkey', lat: 38.9, lng: 35.2, isTarget: true, isSource: false },
  { code: 'SA', name: 'Saudi Arabia', lat: 23.9, lng: 45.1, isTarget: true, isSource: false },
  { code: 'ZA', name: 'South Africa', lat: -30.6, lng: 22.9, isTarget: true, isSource: false },
  { code: 'MX', name: 'Mexico', lat: 23.6, lng: -102.6, isTarget: true, isSource: false },
  { code: 'TW', name: 'Taiwan', lat: 23.7, lng: 121.0, isTarget: true, isSource: false },
  { code: 'VN', name: 'Vietnam', lat: 14.1, lng: 108.3, isTarget: false, isSource: true },
  { code: 'PK', name: 'Pakistan', lat: 30.4, lng: 69.3, isTarget: true, isSource: false },
  { code: 'ID', name: 'Indonesia', lat: -0.8, lng: 113.9, isTarget: true, isSource: false },
  { code: 'NG', name: 'Nigeria', lat: 9.1, lng: 8.7, isTarget: false, isSource: true },
  { code: 'XX', name: 'Unknown', lat: 0, lng: 0, isTarget: false, isSource: true },
];

export const COUNTRY_MAP = Object.fromEntries(COUNTRIES.map(c => [c.code, c]));

export const SOURCE_COUNTRY_CODES = {
  APT28: 'RU',
  APT29: 'RU',
  APT41: 'CN',
  APT10: 'CN',
  LAZARUS: 'KP',
  APT35: 'IR',
  SANDWORM: 'RU',
  VOLTTYPHOON: 'CN',
  FIN7: 'XX',
  SCATTEREDSPIDER: 'XX',
};

export const TARGET_COUNTRIES = COUNTRIES.filter(c => c.isTarget);
export const SOURCE_COUNTRIES = COUNTRIES.filter(c => c.isSource);
