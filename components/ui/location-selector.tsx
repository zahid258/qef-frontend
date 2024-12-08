import React, { useState } from 'react';
import { qatarLocations, QatarLocation } from '@/data/qatar-locations';

interface LocationSelectorProps {
  value: string;
  onChange: (location: string) => void;
  className?: string;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  value,
  onChange,
  className = ''
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // Group locations by city
  const groupedLocations = qatarLocations.reduce((acc, location) => {
    if (!acc[location.city]) {
      acc[location.city] = [];
    }
    acc[location.city].push(location);
    return acc;
  }, {} as Record<string, QatarLocation[]>);

  return (
    <div className="relative">
      <div
        className={`relative cursor-pointer ${className}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <input
          type="text"
          value={searchTerm || value}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Search location... (e.g., Aspire Zone, Al Rayyan)"
          className="h-12 w-full rounded-lg border border-gray-300 bg-white px-4 text-gray-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3"></div>
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
          {Object.entries(groupedLocations).map(([city, locations]) => (
            <div key={city}>
              <div className="bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
                {city}
              </div>
              {locations
                .filter(
                  (location) =>
                    !searchTerm ||
                    location.place
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase()) ||
                    location.city
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase()) ||
                    location.fullName
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase())
                )
                .map((location) => (
                  <div
                    key={location.id}
                    className={`cursor-pointer px-4 py-2 hover:bg-gray-100 ${
                      value === location.fullName
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-gray-900'
                    }`}
                    onClick={() => {
                      onChange(location.fullName);
                      setSearchTerm('');
                      setIsOpen(false);
                    }}
                  >
                    {location.fullName}
                  </div>
                ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
