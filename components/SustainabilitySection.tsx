"use client";
import React from "react";

const SustainabilitySection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-20 py-4">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          <h2 className="text-4xl font-bold tracking-wide">
            SUSTAINABILITY
          </h2>

          <p className="text-lg text-gray-800 leading-relaxed max-w-xl">
            The brands we work with hold trusted certifications that validate
            their sustainable practices, ethical responsibility, and commitment
            to quality.
          </p>
        </div>

        <div className="flex justify-center items-center gap-6 mt-14">
          <img
            src="https://www.hypxwholesale.com/home/oeko.webp"
            alt="OEKO TEX"
            className="h-16 object-contain"
          />
          <img
            src="https://www.hypxwholesale.com/home/sedex-logo.svg"
            alt="Sedex"
            className="h-10 object-contain"
          />
          <img
            src="https://www.hypxwholesale.com/home/gots.webp"
            alt="GOTS"
            className="h-16 object-contain"
          />
        </div>

      </div>

      <div className="w-full border-t border-gray-200"></div>

      <div className="max-w-4xl mx-auto px-4 py-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-2">
              WE SHIP WORLDWIDE
            </h2>
            <p className="text-gray-700 text-lg">
              From us to you, anywhere in the world.
            </p>
          </div>

          <img
            src="https://www.hypxwholesale.com/home/worldwide.webp"
            alt="Worldwide Shipping"
            className="w-full max-w-lg ml-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
