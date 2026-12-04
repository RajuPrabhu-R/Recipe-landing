import { useState } from "react";
import { Heart, Menu, Search, X } from "lucide-react";

const navLinks = ["Recipe", "Meet Maya", "Our Company", "Shop"];

const Header = ({ onSearchClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-6 z-50 px-6 sm:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center rounded-full border border-white/15 bg-black/30 px-6 py-3 backdrop-blur-md md:grid-cols-3">
        
        {/* Left: Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-6 font-mono text-base font-medium md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-white drop-shadow transition-all duration-300 hover:-translate-y-0.5 hover:text-amber-400"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Center: Logo */}
        <div className="flex justify-start md:justify-center">
          <a href="/" aria-label="Home">
            <img
              src="/image.png"
              alt="Brand Logo"
              className="h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </a>
        </div>

        {/* Right: Action Buttons */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onSearchClick}
            aria-label="Focus search"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 md:h-11 md:w-11"
          >
            <Search size={18} />
          </button>

          <button
            type="button"
            aria-label="Favorites"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 md:h-11 md:w-11"
          >
            <Heart size={18} />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 md:hidden"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav className="mx-auto mt-3 flex max-w-7xl flex-col gap-3 rounded-2xl border border-white/15 bg-black/80 p-6 font-mono text-white backdrop-blur-lg md:hidden">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-lg transition-colors hover:bg-white/10 hover:text-amber-400"
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
