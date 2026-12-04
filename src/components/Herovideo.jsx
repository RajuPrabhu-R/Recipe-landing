import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import Header from "./Header";
import Sections from "./Sections";
import { FallingRecipes3D } from "./FallingRecipes3D";

const initialCards = [
  {
    id: 1,
    title: "Fresh Ingredients",
    description:
      "Locally sourced produce and authentic spices prepared fresh every morning for maximum flavor.",
    image: "/image.png",
  },
  {
    id: 2,
    title: "Chef Recipes",
    description:
      "Step-by-step culinary guides crafted by Maya so you can recreate restaurant classics at home.",
    image: "/image.png",
  },
  {
    id: 3,
    title: "Fast Delivery",
    description:
      "Hot, carefully packed pizza and meals delivered straight from our kitchen to your doorstep in minutes.",
    image: "/image.png",
  },
  {
    id: 4,
    title: "Curated Shop",
    description:
      "Explore artisanal sauces, cookware, and pantry staples handpicked for everyday cooking.",
    image: "/image.png",
  },
];

export default function HeroVideo() {
  const videoRef = useRef(null);
  const searchInputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.play().catch((error) => {
        console.warn("Autoplay was prevented by the browser:", error);
      });
    }
  }, []);

  const filteredCards = initialCards.filter((card) => {
    const query = searchQuery.trim().toLowerCase();
    return (
      card.title.toLowerCase().includes(query) ||
      card.description.toLowerCase().includes(query)
    );
  });

  const handleFocusSearch = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Fixed Full-Viewport Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster="/bg.jpg"
        className="fixed inset-0 -z-20 h-full w-full object-cover"
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      {/* Dark Gradient Overlay */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/45 to-black/75" />

       <FallingRecipes3D />

      {/* Sticky Header */}
      <Header onSearchClick={handleFocusSearch} />

      {/* Hero Center Content */}
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 pt-12 text-center text-white">
        <h1 className="mb-4 text-5xl font-bold italic tracking-tight text-amber-400 drop-shadow-lg sm:text-6xl md:text-7xl">
          Best Food
        </h1>

        <img
          src="/image.png"
          alt="Brand Emblem"
          className="mb-8 h-20 w-auto object-contain drop-shadow-md"
        />

        {/* Integrated Search Pill */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full max-w-xl items-center rounded-full bg-white p-1.5 shadow-2xl ring-2 ring-transparent transition-all focus-within:ring-amber-400"
        >
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pizza, recipes, dishes..."
            className="w-full bg-transparent px-5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none sm:text-lg"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
            >
              <X size={18} />
            </button>
          )}

          <button
            type="submit"
            aria-label="Search"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white transition-colors hover:bg-amber-600"
          >
            <Search size={20} />
          </button>
        </form>
      </section>

      {/* Filtered Feature Cards Section */}
      <Sections items={filteredCards} />
    </div>
  );
}
