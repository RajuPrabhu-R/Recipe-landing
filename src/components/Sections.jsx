const cards = [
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
      "Hot, carefully packed meals delivered straight from our kitchen to your doorstep in minutes.",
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

const Sections = ({ items = [] }) => {
  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-16 text-center sm:px-12 lg:px-20">
        <div className="rounded-2xl border border-white/15 bg-black/45 p-10 text-white backdrop-blur-md">
          <p className="text-xl font-semibold">No matching items found</p>
          <p className="mt-2 text-sm text-white/70">
            Try searching for another keyword like &ldquo;pizza&rdquo;, &ldquo;recipes&rdquo;, or &ldquo;spices&rdquo;.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-12 lg:px-20">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((card) => (
          <div
            key={card.id}
            className="flex flex-col items-start gap-4 rounded-2xl bg-white/95 p-6 text-black shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-500/10 p-2.5">
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-contain"
              />
            </div>

            <h3 className="text-xl font-bold tracking-tight text-neutral-900">
              {card.title}
            </h3>

            <p className="text-sm leading-relaxed text-neutral-600">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sections;
