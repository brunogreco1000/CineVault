"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import GenresDropdown from "../ui/GenresDropdown";
import CountryDropdown from "../ui/CountryDropdown";
import { useMovieContext } from "@/context/MovieContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const {
    selectedGenre,
    selectedCountry,
    search,
    setSelectedGenre,
    setSelectedCountry,
    setSearch,
  } = useMovieContext();

  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [openGenres, setOpenGenres] = useState(false);
  const [openCountry, setOpenCountry] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Dropdowns
  const handleOpenGenres = () => {
    setOpenCountry(false);
    setOpenGenres(!openGenres);
  };

  const handleOpenCountry = () => {
    setOpenGenres(false);
    setOpenCountry(!openCountry);
  };

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  // Cerrar dropdowns clickeando afuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGenres(false);
        setOpenCountry(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) => pathname === href;

  // 🔥 RESET AUTOMÁTICO al entrar a Home
  useEffect(() => {
    if (pathname === "/") {
      setSelectedGenre("");
      setSelectedCountry("");
      setSearch("");
    }
  }, [pathname, setSelectedGenre, setSelectedCountry, setSearch]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/movies", label: "Movies" },
    { href: "/tv-series", label: "TV-Series" },
    { href: "/top-imdb", label: "Top IMDb" },
  ];

  const authLinks = !isLoading
    ? user
      ? [{ label: "Logout", action: handleLogout, variant: "red" }]
      : [
          { href: "/login", label: "Login", variant: "blue" },
          { href: "/register", label: "Register", variant: "green" },
        ]
    : [];

  const variantClasses: Record<string, string> = {
    blue: "bg-blue-600 hover:bg-blue-700",
    green: "bg-green-600 hover:bg-green-700",
    red: "bg-red-600 hover:bg-red-700",
  };

  return (
    <nav
      ref={navRef}
      className="bg-gray-900 text-white border-b border-gray-700 shadow-md"
    >
      <div className="flex justify-between items-center h-16 max-w-7xl mx-auto px-6">
        
        {/* LEFT */}
        <div className="flex items-center space-x-6">
          <div className="text-2xl font-bold text-blue-500">CineVault</div>

          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center h-10 px-3 rounded ${
                isActive(href)
                  ? "bg-blue-500 text-white"
                  : "hover:text-blue-400"
              }`}
            >
              {label}
            </Link>
          ))}

          <GenresDropdown
            open={openGenres}
            onToggle={handleOpenGenres}
            onClose={() => setOpenGenres(false)}
            onSelect={setSelectedGenre}
          />
          <CountryDropdown
            open={openCountry}
            onToggle={handleOpenCountry}
            onClose={() => setOpenCountry(false)}
            onSelect={setSelectedCountry}
          />
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Buscar por título, actor o director..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-md bg-gray-800 text-white 
            placeholder-gray-400 focus:outline-none focus:ring-2 
            focus:ring-blue-500"
          />

          <div className="flex items-center gap-2">
            {authLinks.map((item) =>
              "href" in item ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${variantClasses[item.variant ?? "blue"]} px-3 py-2 rounded transition-colors`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  onClick={item.action}
                  className={`${variantClasses[item.variant ?? "red"]} px-3 py-2 rounded transition-colors`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* FILTERS ACTIVE */}
      <div className="max-w-7xl mx-auto px-6 mt-1 flex gap-4 text-sm text-gray-300">
        {selectedGenre && <span>Género: {selectedGenre}</span>}
        {selectedCountry && <span>País: {selectedCountry}</span>}
      </div>
    </nav>
  );
}
