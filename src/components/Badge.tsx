'use client';

interface BadgeProps {
  value: number;
  total?: number;
}

export function Badge({ value, total }: BadgeProps) {
  return (
    <div className="flex items-center px-[5px] h-5 bg-gray-100 border border-gray-300 rounded text-gray-600 text-xs font-semibold leading-none shadow-sm min-w-[35px] justify-center">
      {total ? `${value}/${total}` : value}
    </div>
  );
}
