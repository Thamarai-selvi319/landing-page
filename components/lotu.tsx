"use client";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Maran",
    role: "Co-founder, Full House Productions",
    text:
      "Hypx is my go-to for custom-printed apparel. The colors pop perfectly, and the finish feels premium. I get my wholesale orders within days, and the pricing makes it easy to scale my business. They’ve helped me grow my brand faster than I imagined.",
  },
  {
    name: "Arun",
    role: "Founder, Vanta",
    text:
      "If you're looking for affordable bulk clothing without compromising on quality, Hypx is the one. The print durability really surprised me, especially at this price point. Shipping has always been fast and reliable—I’ve never had a delay. Great customer service, too.",
  },
  {
    name: "Lavan",
    role: "Operations Manager, Vybn Industrie",
    text:
      "Hypx Wholesale has been a game-changer for my brand. The print quality is absolutely top-notch—vibrant, detailed, and durable even after multiple washes. Plus, their shipping is lightning-fast. I always get my bulk orders on time.",
  },
  {
    name: "Ravi Patel",
    role: "T-shirt Seller, Ahmedabad",
    text:
      "I’ve been ordering from Hypx for over a year now. Their prints never crack or fade, and my customers keep coming back because of the quality. Orders usually arrive within 7-8 days max, even large ones. Also, the prices are unbeatable for the quality you get. Five stars!",
  },
  {
    name: "Sana K",
    role: "Online Store Owner, Delhi NCR",
    text:
      "Hypx Wholesale delivers on all fronts—amazing print clarity, consistent sizing, and super quick dispatch. I was skeptical about affordability at first, but they’ve nailed the balance between cost and quality. My best-selling designs are all printed by them.",
  },
];
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  const prev = () =>
    setIndex((index - 1 + testimonials.length) % testimonials.length);
  const next = () =>
    setIndex((index + 1) % testimonials.length);
  const t = testimonials[index];
  return (
    <section className="bg-[#f4f3f1] py-4">
      <div className="max-w-7xl mx-auto px-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-16">TESTIMONIAL</h2>
         <div className="flex gap-6">
  <button onClick={prev} className="w-12 h-12 border border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition">
    <img src="https://www.hypxwholesale.com/home/arrow-left.svg" alt="Previous" className="w-6 h-6" />
  </button>
  <button onClick={next} className="w-12 h-12 border border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition">
    <img src="https://www.hypxwholesale.com/home/arrow-left.svg" alt="Next" className="w-6 h-6 rotate-180" />
  </button>
</div>
        </div>
<div className="relative">
  <div className="flex items-start mb-10 gap-6">
    <img
      src="https://www.hypxwholesale.com/home/quote.svg"
      alt="Quote"
      className="w-12 h-12"
    />
    <div>
      <p className="font-bold text-2xl">{t.name}</p>
      <p className="font-semibold text-lg">{t.role}</p>
    </div>
  </div>
  <p className="text-lg leading-relaxed max-w-xl">
    {t.text}
  </p>
</div>
      </div>
    </section>
  );
}
