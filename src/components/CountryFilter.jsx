import { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { TARGET_COUNTRIES } from '../data/countryData';

export default function CountryFilter({ filterCountries, onChangeFilter }) {
  const [open, setOpen] = useState(false);

  const toggle = code => {
    if (filterCountries.includes(code)) {
      onChangeFilter(filterCountries.filter(c => c !== code));
    } else {
      onChangeFilter([...filterCountries, code]);
    }
  };

  const clearAll = () => onChangeFilter([]);
  const selectAll = () => onChangeFilter(TARGET_COUNTRIES.map(c => c.code));

  return (
    <div className="country-filter">
      <button className="filter-toggle" onClick={() => setOpen(o => !o)}>
        <Filter size={13} />
        <span>FILTER BY TARGET COUNTRY</span>
        {filterCountries.length > 0 && (
          <span className="filter-badge">{filterCountries.length}</span>
        )}
        <ChevronDown size={13} className={`filter-chevron ${open ? 'rotated' : ''}`} />
      </button>

      {filterCountries.length > 0 && (
        <div className="active-filters">
          {filterCountries.map(code => {
            const country = TARGET_COUNTRIES.find(c => c.code === code);
            return (
              <span key={code} className="filter-chip">
                {country?.name || code}
                <button onClick={() => toggle(code)}><X size={10} /></button>
              </span>
            );
          })}
          <button className="clear-filters-btn" onClick={clearAll}>Clear all</button>
        </div>
      )}

      {open && (
        <div className="filter-dropdown">
          <div className="filter-actions">
            <button className="filter-action-btn" onClick={selectAll}>Select All</button>
            <button className="filter-action-btn" onClick={clearAll}>Clear All</button>
          </div>
          <div className="country-grid">
            {TARGET_COUNTRIES.map(country => (
              <button
                key={country.code}
                className={`country-chip ${filterCountries.includes(country.code) ? 'chip-active' : ''}`}
                onClick={() => toggle(country.code)}
              >
                {country.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
