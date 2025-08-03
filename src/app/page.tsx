'use client';

import { useState } from 'react';
import { SearchInput } from '@/components/SearchInput';
import { RegionSection } from '@/components/regions/RegionSection';
import { regionData } from '@/lib/data';
import { Region } from '@/lib/types';
import { Badge } from '@/components/Badge';

export default function Home() {
  const [regions, setRegions] = useState<Region[]>(regionData);
  const [search, setSearch] = useState('');

  // Calculate total stats
  const totalStats = {
    enabled: regions.reduce((acc, r) => acc + r.countries.filter(c => c.isEnabled).length, 0),
    total: regions.reduce((acc, r) => acc + r.countries.length, 0),
    base: regions.reduce((acc, r) => acc + r.countries.filter(c => c.isBase).length, 0),
  };

  // Handle enabling/disabling all regions
  const handleEnableAll = () => {
    setRegions(prev => 
      prev.map(region => ({
        ...region,
        countries: region.countries.map(country => ({
          ...country,
          isEnabled: true
        }))
      }))
    );
  };

  const handleClearAll = () => {
    setRegions(prev => 
      prev.map(region => ({
        ...region,
        countries: region.countries.map(country => ({
          ...country,
          isEnabled: false
        }))
      }))
    );
  };

  // Toggle individual country
  const handleToggleCountry = (regionName: string, countryName: string) => {
    setRegions(prev =>
      prev.map(region =>
        region.name === regionName
          ? {
              ...region,
              countries: region.countries.map(country =>
                country.name === countryName
                  ? { ...country, isEnabled: !country.isEnabled }
                  : country
              )
            }
          : region
      )
    );
  };

  // Toggle region expansion
  const handleToggleRegion = (name: string) => {
    setRegions(prev => 
      prev.map(region => 
        region.name === name 
          ? { ...region, isExpanded: !region.isExpanded }
          : region
      )
    );
  };

  // Filter regions based on search
  const filteredRegions = search
    ? regions.map(region => ({
        ...region,
        isExpanded: region.countries.some(
          country => country.name.toLowerCase().includes(search.toLowerCase())
        ),
        countries: region.countries.filter(
          country => country.name.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter(region => region.countries.length > 0)
    : regions;

  return (
    <main className="min-h-screen bg-[#f5f5f5] py-8">
      <div className="w-[960px] mx-auto bg-white rounded-lg shadow-sm p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-5">
          <h1 className="text-gray-700 text-lg font-medium leading-[1.21]">Settings</h1>
          
          <div className="flex gap-[22px]">
            {/* Enabled Regions */}
            <div className="flex-1 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[5px]">
                  <h2 className="text-gray-500 text-sm font-semibold leading-[1.43] whitespace-nowrap">Enabled Regions:</h2>
                  <Badge value={totalStats.enabled} total={totalStats.total} />
                </div>
                <div className="flex gap-[7px]">
                  <button 
                    onClick={handleEnableAll}
                    className="flex items-center gap-1 px-2 h-[26px] bg-white border border-gray-300 rounded-md text-gray-600 text-sm font-medium leading-[1.57] shadow-sm hover:bg-gray-100 transition-colors"
                  >
                    <i className={`fa-regular fa-circle-check text-gray-500 text-base`} />
                    <span>Enable all</span>
                  </button>
                  <button 
                    onClick={handleClearAll}
                    className="flex items-center gap-1 px-2 h-[26px] bg-white border border-gray-300 rounded-md text-gray-600 text-sm font-medium leading-[1.57] shadow-sm hover:bg-gray-100 transition-colors"
                  >
                    <i className={`fa-regular fa-circle-xmark text-gray-500 text-base`} />
                    <span>Clear all</span>
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm font-normal leading-[1.43]">Text</p>
            </div>

            {/* Base Regions */}
            <div className="flex-1 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[5px]">
                  <h2 className="text-gray-500 text-sm font-semibold leading-[1.43] whitespace-nowrap">Base Regions:</h2>
                  <Badge value={totalStats.base} total={totalStats.total} />
                </div>
                <div className="flex gap-[7px]">
                  <button className="flex items-center gap-1 px-2 h-[26px] bg-white border border-gray-300 rounded-md text-gray-600 text-sm font-medium leading-[1.57] shadow-sm hover:bg-gray-100">
                    <i className="fa-solid fa-circle-check text-gray-500 w-4 h-4 flex items-center justify-center" />
                    <span>Enable all</span>
                  </button>
                  <button className="flex items-center gap-1 px-2 h-[26px] bg-white border border-gray-300 rounded-md text-gray-600 text-sm font-medium leading-[1.57] shadow-sm hover:bg-gray-100">
                    <i className="fa-solid fa-circle-xmark text-gray-500 w-4 h-4 flex items-center justify-center" />
                    <span>Clear all</span>
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm font-normal leading-[1.43]">Text</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <SearchInput value={search} onChange={setSearch} />
          <div className="flex flex-col gap-5">
            {filteredRegions.map((region) => (
              <RegionSection
                key={region.name}
                region={region}
                onToggle={handleToggleRegion}
                onToggleCountry={handleToggleCountry}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
