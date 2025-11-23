"use client";

import { useEffect, useRef } from "react";

interface DropdownProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelect: (genre: string) => void;
}

const genres = [
  "Action","Action & Adventure","Adventure","Animation","Biography","Comedy",
  "Costume","Crime","Documentary","Drama","Family","Fantasy","Film-Noir",
  "Game-Show","History","Horror","Jen Statsky","Kungfu","Music","Musical",
  "Mystery","Mythological","News","Psychological","Reality","Reality-TV",
  "Romance","Sci-Fi","Sci-Fi & Fantasy","Science Fiction","Short","Sitcom",
  "Sport","Talk-Show","Thriller","TV Movie","TV Show","Vito Glazers","War","Western"
];

const GenresDropdown: React.FC<DropdownProps> = ({ open, onToggle, onClose, onSelect }) => {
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
        Genres
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-96 max-h-72 overflow-y-auto bg-gray-800 text-gray-100 shadow-lg rounded-md z-20 p-4 grid grid-cols-3 gap-x-4 gap-y-2">
          {genres.map((genre, idx) => (
            <button
              key={idx}
              onClick={() => { onSelect(genre); onClose(); }}
              className="block px-2 py-1 hover:bg-gray-700 rounded transition text-sm whitespace-nowrap text-left"
            >
              {genre}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default GenresDropdown;
