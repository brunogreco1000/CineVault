"use client";

import { useEffect, useRef } from "react";

interface DropdownProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelect: (country: string) => void; 
}

const countries = [
  "Argentina","Brazil","Canada","Chile","China","Colombia","France",
  "Germany","India","Italy","Japan","Mexico","Spain","UK","USA"
];

const CountryDropdown: React.FC<DropdownProps> = ({ open, onToggle, onClose, onSelect }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={onToggle}
        className="px-4 py-2 text-white hover:text-blue-400 transition font-medium"
      >
        Country
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-80 max-h-72 overflow-y-auto bg-gray-800 text-gray-100 shadow-lg rounded-md z-20 p-4 grid grid-cols-2 gap-x-4 gap-y-2">
          {countries.map((country, idx) => (
            <button
              key={idx}
              onClick={() => { onSelect(country); onClose(); }}
              className="block px-2 py-1 hover:bg-gray-700 rounded transition text-sm whitespace-nowrap text-left"
            >
              {country}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CountryDropdown;
