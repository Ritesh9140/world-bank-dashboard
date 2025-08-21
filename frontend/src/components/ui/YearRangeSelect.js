import React from 'react';

const YearRangeSelect = ({ startYear, endYear, onStartYearChange, onEndYearChange }) => {
  // Generate year options from 1960 to current year
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1959 }, (_, i) => 1960 + i);
  
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="start-year" className="block text-sm font-medium text-gray-700 mb-2">
          Start Year
        </label>
        <select
          id="start-year"
          value={startYear}
          onChange={(e) => onStartYearChange(e.target.value)}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
        >
          {years.map(year => (
            <option key={`start-${year}`} value={year} disabled={year > endYear}>
              {year}
            </option>
          ))}
        </select>
      </div>
      
      <div>
        <label htmlFor="end-year" className="block text-sm font-medium text-gray-700 mb-2">
          End Year
        </label>
        <select
          id="end-year"
          value={endYear}
          onChange={(e) => onEndYearChange(e.target.value)}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
        >
          {years.map(year => (
            <option key={`end-${year}`} value={year} disabled={year < startYear}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default YearRangeSelect;