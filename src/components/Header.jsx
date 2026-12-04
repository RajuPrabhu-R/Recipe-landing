import { Heart, Menu, Search } from "lucide-react";

const navLinks = ["Recipe", "Meet Maya", "Our Company", "Shop"];

const Header = () => {
  return (
    <header className="sticky top-6 z-50 px-6 sm:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center rounded-full border border-white/15 bg-black/25 px-6 py-3 backdrop-blur-md md:grid-cols-3">
        
        {/* Left: Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-6 font-mono text-base font-medium md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-white drop-shadow transition-all duration-300 hover:-translate-y-0.5 hover:text-white/70"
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
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 md:h-11 md:w-11"
          >
            <Search size={18} />
          </button>

          <button
            type="button"
            aria-label="Favorites"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 md:h-11 md:w-11"
          >
            <Heart size={18} />
          </button>

          <button
            type="button"
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 md:h-11 md:w-11"
          >
            <Menu size={18} />
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;
