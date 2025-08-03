'use client';

import { Badge } from '../Badge';
import { RegionLabel } from './RegionLabel';
import { RegionStats } from '@/lib/types';

interface RegionHeaderProps {
  name: string;
  stats: RegionStats;
  isExpanded: boolean;
  isEnabled: boolean;
  onToggle: () => void;
}

export function RegionHeader({ name, stats, isExpanded, isEnabled, onToggle }: RegionHeaderProps) {
  return (
    <div className="px-[10px] py-[13px]">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between gap-4">
            <RegionLabel 
              name={name}
              isExpanded={isExpanded}
              isEnabled={isEnabled}
              onClick={onToggle}
            />
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-[5px]">
                <span className="text-gray-500 text-sm font-semibold whitespace-nowrap">Enabled Regions:</span>
                <Badge value={stats.enabled} total={stats.total} />
              </div>
              <div className="flex items-center gap-[5px]">
                <span className="text-gray-500 text-sm font-semibold whitespace-nowrap">Base Regions:</span>
                <Badge value={stats.base} total={stats.total} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
