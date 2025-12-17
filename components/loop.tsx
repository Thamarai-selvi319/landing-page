"use client";
import React from "react";

const images = [
  "https://cdn.sanity.io/images/05m1mei2/production/f6fa1d303c9d8dff0b33e2f6b60f7af15af44604-995x995.webp",
  "https://cdn.sanity.io/images/05m1mei2/production/c8e0608af7392d783e0f4bca7268b202fac7908d-1042x1042.webp",
  "https://cdn.sanity.io/images/05m1mei2/production/b69a98eb5352f2bef2e107f8358c5a1681a35bb2-500x500.webp",
  "https://cdn.sanity.io/images/05m1mei2/production/4467b07ef00e0f0e709d7aad755627612aac3750-507x507.webp",
  "https://cdn.sanity.io/images/05m1mei2/production/5d42b6e75714de302633ae217daa320dee9607a2-1024x1024.webp",
  "https://cdn.sanity.io/images/05m1mei2/production/96a856646878ffa85610bbf7e5fb0444c4d92d74-1080x1080.webp",
  "https://cdn.sanity.io/images/05m1mei2/production/3cc8417f9e7f77e7f5ee9d644f506b71432035c0-1024x1024.webp",
];

const Loop = () => {
  return (
    <section className="bg-white py-1 overflow-hidden">
      <div className="max-w-7xl mx-auto px-3">
        <h2 className="text-center text-3xl md:text-2xl font-semibold mb-10 tracking-wide">
          BRANDS WE HAVE WORKED WITH
        </h2>

        <div className="relative w-full overflow-hidden">
          <div className="flex w-max animate-marquee gap-1 items-center">
  {[...images, ...images].map((image, index) => (
    <div
      key={index}
      className="flex items-center justify-center
                 w-[240px] h-[120px]"
    >
      <img
        src={image}
        alt={`Brand ${index}`}
        className="max-w-[200px] max-h-[100px] object-contain"
      />
    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
};

export default Loop;
