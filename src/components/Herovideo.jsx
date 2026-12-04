import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import Header from "./Header";
import Sections from "./Sections";

export default function HeroVideo() {
  const videoRef = useRef(null);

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

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search submission here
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

      {/* Sticky Header */}
      <Header />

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
          onSubmit={handleSearch}
          className="flex w-full max-w-xl items-center rounded-full bg-white p-1.5 shadow-2xl ring-2 ring-transparent transition-all focus-within:ring-amber-400"
        >
          <input
            type="search"
            name="search"
            placeholder="Search pizza, recipes, dishes..."
            className="w-full bg-transparent px-5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none sm:text-lg"
          />
          <button
            type="submit"
            aria-label="Search"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white transition-colors hover:bg-amber-600"
          >
            <Search size={20} />
          </button>
        </form>
      </section>

      {/* 4-Column Feature Cards Section */}
      <Sections />
    </div>
  );
}
