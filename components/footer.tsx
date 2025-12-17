"use client"
import { FC } from "react"
import { FaInstagram, FaYoutube, FaFacebook, FaMapMarker, FaPhone } from "react-icons/fa"
const Footer: FC = () => {
  return (
    <footer className="bg-black text-white w-full">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">HYPX</h1>
          <p className="text-sm text-gray-300 text-justify">
            At Hypx, we believe in providing more than just clothing – we deliver value and quality you can count on. Your satisfaction is our priority, and we're excited to continue supporting your business with every order.
          </p>
          <p className="text-sm font-semibold">Subscribe to our newsletter</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-2 py-1 text-white rounded-sm"
            />
            <button className="px-3 py-1  text-white ">→</button>
          </div>
        </div>
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Quick Links</h2>
          <ul className="space-y-3 text-white-300 text-sm">
            <li>Home</li>
            <li>Contact Us</li>
            <li>Our Story ▼</li>
          </ul>
        </div>
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Shop Now</h2>
          <ul className="space-y-3 text-white-300 text-sm">
            <li>Men</li>
            <li>Women</li>
            <li>Uniforms</li>
            <li>Accessories</li>
          </ul>
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold">Reach Us</h2>
          <div className="flex items-start gap-2 text-sm text-white-300">
            <FaMapMarker className="mt-1 flex-shrink-0" />
            <p className="text-justify">
              990,TNHB Housing Colony, Main Board Rd, Velachery, TNHB Colony, Chennai, Tamil Nadu 600042
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-white-300">
            <FaPhone className="flex-shrink-0" />
            <p>+91 8939221302</p>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-4 py-4 max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <div className="flex items-center gap-4">
          <p>@HYPX.STORE 2025</p>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <p className="text-white font-semibold">Build by</p>
          <img
            src="/WhatsApp Image 2025-12-17 at 12.55.59 PM.jpeg"
            alt="Logo"
            className="h-15"
          />
        </div>
      </div>
    </footer>
  )
}
export default Footer
