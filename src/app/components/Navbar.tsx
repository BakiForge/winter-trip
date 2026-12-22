"use client";

import { Snowflake, Menu } from "lucide-react";
import { useContext } from "react";
import Link from "next/link";
import { CartContext } from "../context/CartContext";

export default function Navbar() {

    const {totalQuantity} = useContext(CartContext)

    return (
          <nav className="absolute top-0 left-0 z-20 w-full px-6 md:px-16 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Snowflake size={32} className="text-[#f4f0bb]" />
            <span className="text-2xl font-bold text-white tracking-tight">
              Winter<span className="text-[#da2c38]">Trip</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10 text-white font-medium">

            <Link href="/orders" className="relative hover:text-[#da2c38] transition">
              <img
                src="/shopping-cart.svg"
                alt="Shopping cart"
                className="w-7 h-7 brightness-0 invert"
              />

              <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-[#da2c38] text-white text-xs font-bold">
                {totalQuantity}
              </span>
            </Link>

            <Link href="/" className="hover:text-[#da2c38] transition">
              Home
            </Link>
            <Link href="/#about" className="hover:text-[#da2c38] transition">
              About Us
            </Link>
            <Link
              href="/trips"
              className="bg-[#da2c38] text-white px-7 py-3 rounded-full hover:bg-[#b91f2b] transition"
            >
              Book Trip
            </Link>
          </div>

          <button className="md:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </nav>
    );
}