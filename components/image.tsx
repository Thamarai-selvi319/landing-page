"use client";
import React from "react";
const categories = [
  {
    name: "Men",
    image: "https://www.hypxwholesale.com/home/MEN.webp",
  },
  {
    name: "Women",
    image: "https://www.hypxwholesale.com/home/WOMEN.webp",
  },
  {
    name: "Uniforms",
    image: "https://www.hypxwholesale.com/home/UNIFORM.webp",
  },
  {
    name: "Accessories",
    image: "https://www.hypxwholesale.com/home/ACCESSORIES.webp",
  },
];
const Categories = () => {
  return (
    <section className="bg-white py-12">
      <div className="max-w-4xl mx-auto px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="relative w-full h-[240px] md:h-[280px] overflow-hidden cursor-pointer group"
            > 
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white text-3xl font-semibold tracking-wide">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Categories;
