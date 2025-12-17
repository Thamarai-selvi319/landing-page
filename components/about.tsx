"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-semibold mb-6">About us</h2>

        <div className="relative w-full h-[420px] overflow-hidden rounded-sm">

          <img
            src="https://i.etsystatic.com/12043905/r/il/eafffb/1949400985/il_1080xN.1949400985_dxh0.jpg"
            alt="About HYPX"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20"></div>

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-xl px-10 text-black">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                HYPX - where bulk <br /> meets value!
              </h1>

              <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
                Learn more
              </button>
            </div>
          </div>

        </div>

        <p className="text-gray-700 mt-6 max-w-7xl leading-relaxed line-clamp-2">
  <span className="font-bold  ">At HYPX</span>,we believe that style is personal, and your clothes should reflect who you are. That’s why we specialize in customized apparel, crafted to match your unique vision. Whether you want to tweak the design, play with colors, or add that personal touch, we bring your ideas to life with precision and flair.
</p>


      </div>
    </section>
  );
};

export default About;
