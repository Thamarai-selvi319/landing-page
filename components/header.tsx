 "use client";
 import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
} from "@/components/ui/menubar"
import { ChevronDown } from "lucide-react";
import { useState } from "react";
const navItems = [
  "Blanks",
  "Men",
  "Women",
  "Accessories",
  "Uniform",
  "Our story",
];
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white text-black shadow-sm overflow-hidden">
<div className="flex h-16 items-center gap-6 px-2">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <span className="text-black font-bold text-2xl">HYPX</span>
          <span className="text-black-500 font-light text-2xl">|</span>
          <span className="text-black-500 font-light text-2xl">Wholesale</span>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

   <div className="flex flex-1 items-center justify-center">
  <Menubar className="hidden md:flex border-none bg-transparent shadow-none">
    <MenubarMenu>
      <MenubarTrigger className="font-semibold">Blanks</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>Men</MenubarItem>
        <MenubarItem>Women</MenubarItem>
        <MenubarItem>Unisex</MenubarItem>
        <MenubarItem>Kids</MenubarItem>
        <MenubarItem>Accessories</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger className="font-semibold">Men</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>T-Shirt</MenubarItem>
        <MenubarItem>Tank</MenubarItem>
        <MenubarItem>Jacket</MenubarItem>
        <MenubarItem>Sweatshirt</MenubarItem>
        <MenubarItem>Hoodie</MenubarItem>
        <MenubarItem>Gym Wear</MenubarItem>
        <MenubarItem>Shorts</MenubarItem>
        <MenubarItem>Pants</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger className="font-semibold">Women</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>T-Shirt</MenubarItem>
        <MenubarItem>Tank</MenubarItem>
        <MenubarItem>Crop Top</MenubarItem>
        <MenubarItem>Jacket</MenubarItem>
        <MenubarItem>Sweatshirt</MenubarItem>
        <MenubarItem>Hoodie</MenubarItem>
        <MenubarItem>Gym Wear</MenubarItem>
        <MenubarItem>Shorts</MenubarItem>
        <MenubarItem>Pants</MenubarItem>
      </MenubarContent>
    </MenubarMenu>

    <MenubarMenu>
      <MenubarTrigger className="font-semibold">Accessories</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>Bags</MenubarItem>
        <MenubarItem>Caps</MenubarItem>
      </MenubarContent>
    </MenubarMenu>

    <MenubarMenu>
      <MenubarTrigger className="font-semibold">Uniform</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>School Uniform</MenubarItem>
        <MenubarItem>Corporate Uniform</MenubarItem>
        <MenubarItem>Chef Uniform</MenubarItem>
        <MenubarItem>Construction & Medical Wear</MenubarItem>
      </MenubarContent>
    </MenubarMenu>

    <MenubarMenu>
      <MenubarTrigger className="font-semibold">Our Story <ChevronDown /></MenubarTrigger>
      <MenubarContent>
        <MenubarItem>About Us</MenubarItem>
        <MenubarItem>Our Customizations</MenubarItem>
        <MenubarItem>Sustainability</MenubarItem>
        <MenubarSeparator />
        <MenubarItem>Our Policy</MenubarItem>
        <MenubarItem>Terms & Conditions</MenubarItem>
      </MenubarContent>
    </MenubarMenu>

  </Menubar>
</div>

{/* Mobile Menu */}
{mobileMenuOpen && (
  <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-t shadow-lg overflow-hidden max-h-96 overflow-y-auto">
    <div className="px-4 py-2 space-y-2">
      <div className="font-semibold">Blanks</div>
      <div className="pl-4 space-y-1 text-sm">
        <div>Men</div>
        <div>Women</div>
        <div>Unisex</div>
        <div>Kids</div>
        <div>Accessories</div>
      </div>
      <div className="font-semibold">Men</div>
      <div className="pl-4 space-y-1 text-sm">
        <div>T-Shirt</div>
        <div>Tank</div>
        <div>Jacket</div>
        <div>Sweatshirt</div>
        <div>Hoodie</div>
        <div>Gym Wear</div>
        <div>Shorts</div>
        <div>Pants</div>
      </div>
      <div className="font-semibold">Women</div>
      <div className="pl-4 space-y-1 text-sm">
        <div>T-Shirt</div>
        <div>Tank</div>
        <div>Crop Top</div>
        <div>Jacket</div>
        <div>Sweatshirt</div>
        <div>Hoodie</div>
        <div>Gym Wear</div>
        <div>Shorts</div>
        <div>Pants</div>
      </div>
      <div className="font-semibold">Accessories</div>
      <div className="pl-4 space-y-1 text-sm">
        <div>Bags</div>
        <div>Caps</div>
      </div>
      <div className="font-semibold">Uniform</div>
      <div className="pl-4 space-y-1 text-sm">
        <div>School Uniform</div>
        <div>Corporate Uniform</div>
        <div>Chef Uniform</div>
        <div>Construction & Medical Wear</div>
      </div>
      <div className="font-semibold">Our Story ▼</div>
      <div className="pl-4 space-y-1 text-sm">
        <div>About Us</div>
        <div>Our Customizations</div>
        <div>Sustainability</div>
        <div>Our Policy</div>
        <div>Terms & Conditions</div>
      </div>
    </div>
  </div>
)}

 <div className="flex items-center gap-4">
    <button
      type="button"
      className="p-2 text-gray-800 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
      aria-label="Search"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="16.65" y1="16.65" x2="21" y2="21" />
      </svg>
    </button>

    <button
      type="button"
      className="p-2 text-gray-800 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
      aria-label="Shopping cart"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
      >
        <path d="M6 6h15l-1.5 9h-12z" />
        <path d="M6 6 4 3" />
        <circle cx="9" cy="19" r="1" />
        <circle cx="17" cy="19" r="1" />
      </svg>
    </button>

    <button
      type="button"
      className="rounded-md bg-black px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
    >
      Contact Us
    </button>
  </div>
      </div>
    </header>
  );
}
