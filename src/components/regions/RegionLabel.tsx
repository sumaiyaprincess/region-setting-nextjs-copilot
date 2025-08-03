'use client';

interface RegionLabelProps {
  name: string;
  isExpanded: boolean;
  isEnabled: boolean;
  onClick: () => void;
}

export function RegionLabel({ name, isExpanded, isEnabled, onClick }: RegionLabelProps) {
  return (
    <div className="flex items-center gap-2 cursor-pointer min-w-[200px]" onClick={onClick}>
      <i className={`fa-solid ${isEnabled ? 'fa-circle-check text-success' : 'fa-circle-plus text-gray-500'} text-base w-5 h-5 flex items-center justify-center`} />
      <span className="text-gray-700 text-base font-semibold leading-[1.21]">{name}</span>
      <i className={`fa-solid ${isExpanded ? 'fa-chevron-down' : 'fa-chevron-right'} text-gray-500 text-sm ml-2 w-3 h-3 flex items-center justify-center`} />
    </div>
  );
}
