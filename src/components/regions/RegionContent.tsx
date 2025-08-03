'use client';

import { Country } from '@/lib/types';

interface RegionContentProps {
  countries: Country[];
  regionName: string;
  onToggleCountry: (regionName: string, countryName: string) => void;
}

export function RegionContent({ countries, regionName, onToggleCountry }: RegionContentProps) {
  return (
    <div className="px-2.5 pb-2.5">
      <div className="flex flex-col gap-[5px]">
        {countries.map((country) => (
          <div 
            key={`${country.code}-${country.name}`} 
            className="flex justify-between items-center p-2.5 border border-gray-200 rounded-md bg-white hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={() => onToggleCountry(regionName, country.name)}
          >
            <div className="flex items-center gap-2">
              <i className={`fa-solid fa-circle-check text-base ${country.isEnabled ? 'text-success' : 'text-gray-500'}`} />
              <div className="flex items-center gap-2">
                <img
                  src={`https://flagcdn.com/w20/${country.code}.png`}
                  width="16"
                  height="11"
                  alt={country.name}
                  className="rounded-[2px] object-cover border-[0.286px] border-gray-100"
                />
                <span className="text-gray-500 text-sm font-semibold leading-[1.43]">{country.name}</span>
              </div>
            </div>
            {country.isBase && (
              <div className="flex items-center gap-1 px-1.5 py-1 h-5 bg-[#120B3C] rounded text-white text-xs font-semibold leading-none shadow-sm">
                <i className="fa-regular fa-circle-check text-xs" />
                <span>BASE</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
