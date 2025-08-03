'use client';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-white border border-[#B4BDC5] rounded-lg h-[50px]">
      <i className="fa-regular fa-magnifying-glass text-[#B4BDC5] text-base w-5 h-5 flex items-center justify-center" />
      <input
        type="text"
        placeholder="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 border-none outline-none text-[15px] leading-[1.53] text-gray-600 placeholder-gray-400 bg-transparent"
      />
    </div>
  );
}