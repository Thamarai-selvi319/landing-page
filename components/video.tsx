"use client";
import React from "react";

const Video: React.FC = () => {
  const videoId = "fJgwVW9rKHA";

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`;

  return (
    <div className="w-full h-[600px] relative overflow-hidden bg-black">
      <iframe
        src={embedUrl}
        title="Background Video"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        className="
          absolute
          -top-24
          left-0
          w-full
          h-[calc(100%+12rem)]
          pointer-events-none
        "
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 h-full flex items-centerb justify-center mt-50 right-35">
        <div className="max-w-3xl px-10 text-white">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Customise your order
          </h1>

          <p className="mt-4 text-2xl md:text-2xl font-semibold opacity-90">
            HYPX Wholesale – Your Design. No limit
          </p>

          <button
            className="
              mt-6
              bg-white
              text-black
              px-6
              py-3
              rounded-md
              font-medium
              hover:bg-gray-200
              transition
            "
          >
            Shop now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Video;
