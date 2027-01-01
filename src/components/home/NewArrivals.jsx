import { useState } from "react";

const CATEGORIES = [
  "Men’s Fashion",
  "Women’s Fashion",
  "Women Accessories",
  "Men Accessories",
  "Discount Deals",
];

const PRODUCTS = [
  "Shiny Dress",
  "Long Dress",
  "Full Sweater",
  "White Dress",
  "Colorful Dress",
  "White Shirt",
].map((name, i) => ({
  id: i + 1,
  name,
  brand: "Al Karam",
  category: "Women’s Fashion",
  image: `/images-3/arrival-${i + 1}.png`,
  rating: 5,
  reviews: "4.1k",
  price: 95.5,
  status: "Almost Sold Out",
}));

function ProductCard({ product }) {
  const { name, brand, image, rating, reviews, price, status } = product;

  return (
    <article className="rounded-xl bg-white p-[19px] shadow-[0_10px_40px_rgba(0,0,0,0.07)] transition hover:-translate-y-1">
      <img
        src={image}
        alt={name}
        className="aspect-[189/137] w-full rounded-lg object-cover"
      />

      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base text-[#484848]">{name}</h3>
          <p className="text-[10px] text-[#8a8a8a]">{brand}</p>
        </div>
        <p
          className="text-base tracking-wide text-[#ffa800]"
          aria-label={`Rated ${rating} out of 5`}
        >
          {"★".repeat(rating)}
        </p>
      </div>

      <p className="mt-4 text-[10px] text-black">({reviews}) Customer Reviews</p>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-lg font-medium text-[#484848]">${price.toFixed(2)}</p>
        <p className="text-[10px] text-[#ff4646]">{status}</p>
      </div>
    </article>
  );
}

export default function NewArrivals() {
  const [active, setActive] = useState("Women’s Fashion");
  const products = PRODUCTS.filter((product) => product.category === active);

  return (
    <section className="bg-white px-5 py-16 font-['Poppins',sans-serif]">
      <div className="mx-auto max-w-[977px] text-center">
        <h2 className="font-['Volkhov',serif] text-3xl text-[#484848] sm:text-4xl">
          New Arrivals
        </h2>
        <p className="mx-auto mt-4 max-w-[460px] text-[13px] leading-5 text-[#8a8a8a]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
          duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
          sollicitudin
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3 lg:gap-[22px]">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={`h-[43px] min-w-[158px] cursor-pointer rounded-lg px-4 text-[13px] transition ${
                active === category
                  ? "bg-black text-white shadow-[0_10px_20px_rgba(0,0,0,0.2)]"
                  : "bg-[#fafafa] text-[#8a8a8a] hover:bg-neutral-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {products.length > 0 ? (
          <div className="mt-10 grid gap-[46px] text-left sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-[#8a8a8a]">No products in this category yet.</p>
        )}

        <a
          href="/new-arrivals"
          className="mt-10 inline-block rounded-lg bg-black px-12 py-3 text-[13px] text-white shadow-[0_10px_20px_rgba(0,0,0,0.15)] transition hover:bg-neutral-800"
        >
          View More
        </a>
      </div>
    </section>
  );
}