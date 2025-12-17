"use client";
import React, { useEffect, useState } from "react";

const products = [
  {
    name: "Basic tee",
    image:
      "https://cdn.sanity.io/images/05m1mei2/production/8228c1ddf39411e14cce1addad42d35b660be142-1024x1024.png",
    filters: ["", "hue-rotate(120deg)", "grayscale(1) brightness(1.2)"],
  },
  {
    name: "Polo Tees",
    image:
      "https://cdn.sanity.io/images/05m1mei2/production/cbb7e8eb9cdf7bdbcec39b738de417f1bb458e5f-1536x1536.png",
    filters: ["", "hue-rotate(35deg) saturate(1.2)"],
  },
  {
    name: "Hoodie",
    image:
      "https://cdn.sanity.io/images/05m1mei2/production/44f8bb16992ba2dfbe4e0c3f11d89d5db1aa6aed-1536x1536.png",
    filters: ["", "invert(1) brightness(0.8)"],
  },
  {
    name: "Baseball Cap",
    image:
      "https://cdn.sanity.io/images/05m1mei2/production/db038b6614d4c199fb22d5ef652b7c859afd3bf5-1024x1024.png",
    filters: ["", "grayscale(1) brightness(0.6)"],
  },
];
const Card = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [filterIndex, setFilterIndex] = useState(0);
  useEffect(() => {
    if (hovered === null) return;
    const interval = setInterval(() => {
      setFilterIndex((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, [hovered]);
 return (
    <section className="bg-[#f5f4f2] py-14 w-full">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center mb-10 px-18">
          <h2 className="text-3xl font-semibold ">Best Sellers</h2>
          <button className="flex items-center gap-1 text-sm font-medium hover:underline">
            Explore <span>›</span>
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-300 p-5 flex flex-col w-56"
            >
              <div
                className="flex justify-center items-center h-[200px]"
                onMouseEnter={() => {
                  setHovered(index);
                  setFilterIndex(0);
                }}
                onMouseLeave={() => setHovered(null)}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-[160px] object-contain transition-all duration-500"
                  style={{
                    filter:
                      hovered === index
                        ? item.filters[
                            filterIndex % item.filters.length
                          ]
                        : "",
                  }}
                />
              </div>
              <h3 className="text-base font-medium mt-4 mb-5 text-center">
                {item.name}
              </h3>
              <div className="flex gap-1 mt-auto">
                <button className="flex-2 border border-black text-black py-1 text-sm hover:bg-black hover:text-white transition">
                   Add to cart
                </button>
                <button className="flex-2 bg-black text-white py-1 text-sm hover:opacity-90 transition">
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Card;
