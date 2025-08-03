'use client';

import { Region } from '@/lib/types';
import { RegionHeader } from './RegionHeader';
import { RegionContent } from './RegionContent';

interface RegionSectionProps {
  region: Region;
  onToggle: (name: string) => void;
  onToggleCountry: (regionName: string, countryName: string) => void;
}

export function RegionSection({ region, onToggle, onToggleCountry }: RegionSectionProps) {
  const stats = {
    enabled: region.countries.filter(c => c.isEnabled).length,
    total: region.countries.length,
    base: region.countries.filter(c => c.isBase).length,
  };

  const isEnabled = stats.enabled > 0;

  return (
    <div className={`border border-gray-200 rounded-md overflow-hidden bg-white ${region.isExpanded ? 'expanded' : ''}`}>
      <RegionHeader
        name={region.name}
        stats={stats}
        isExpanded={region.isExpanded}
        isEnabled={isEnabled}
        onToggle={() => onToggle(region.name)}
      />
      {region.isExpanded && (
        <RegionContent 
          countries={region.countries}
          regionName={region.name}
          onToggleCountry={onToggleCountry}
        />
      )}
    </div>
  );
}
