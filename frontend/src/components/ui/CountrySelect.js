import React, { useState, useEffect } from 'react';

// Common country codes for quick selection
const COMMON_COUNTRIES = [
  { code: 'USA', name: 'United States' },
  { code: 'CAN', name: 'Canada' },
  { code: 'GBR', name: 'United Kingdom' },
  { code: 'DEU', name: 'Germany' },
  { code: 'FRA', name: 'France' },
  { code: 'JPN', name: 'Japan' },
  { code: 'CHN', name: 'China' },
  { code: 'IND', name: 'India' },
  { code: 'BRA', name: 'Brazil' },
  { code: 'AUS', name: 'Australia' },
];

const CountrySelect = ({ selectedCountries, onCountriesChange }) => {
  const [countries, setCountries] = useState(COMMON_COUNTRIES);
  
  const handleCountryChange = (e) => {
    const countryCode = e.target.value;
    const isChecked = e.target.checked;
    
    let updatedCountries;
    
    if (isChecked) {
      updatedCountries = [...selectedCountries, countryCode];
    } else {
      updatedCountries = selectedCountries.filter(c => c !== countryCode);
    }
    
    // Use the correct prop name
    onCountriesChange(updatedCountries);
  };

  return (
    <div className="space-y-3">
      <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-gray-50">
        {countries.map(country => (
          <div key={country.code} className="flex items-center mb-2 last:mb-0">
            <input
              type="checkbox"
              id={`country-${country.code}`}
              value={country.code}
              checked={selectedCountries.includes(country.code)}
              onChange={handleCountryChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label 
              htmlFor={`country-${country.code}`} 
              className="ml-2 text-sm text-gray-700 cursor-pointer hover:text-gray-900"
            >
              {country.name} ({country.code})
            </label>
          </div>
        ))}
      </div>
      <div className="text-xs text-gray-500">
        {selectedCountries.length} countries selected
      </div>
    </div>
  );
};

export default CountrySelect;