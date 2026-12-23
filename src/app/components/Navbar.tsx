"use client";

import { Snowflake, Menu, X } from "lucide-react";
import { useContext, useState } from "react";
import Link from "next/link";
import { CartContext } from "../context/CartContext";
import { usePathname } from "next/navigation";
 
export default function Navbar() {

    const {totalQuantity} = useContext(CartContext)
    const pathname = usePathname();
    const isHome = pathname === "/";

    const [menuOpen, setMenuOpen] = useState(false);
    
    function closeMenu() {
      setMenuOpen(false);
    }

    return (
          <>
          <nav className={`absolute top-0 left-0 z-30 w-full px-6 md:px-16 py-6 ${
                isHome ? "bg-transparent" : "bg-[#226f54]"
            }`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <Link href="/" onClick={closeMenu} className="flex items-center gap-2">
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

                    <button
                        onClick={() => setMenuOpen(true)}
                        className="md:hidden text-white"
                        aria-label="Open menu"
                    >
                        <Menu size={30} />
                    </button>
                </div>
            </nav>

            <div
                className={`fixed inset-0 z-50 bg-[#226f54] flex flex-col transition-all duration-300 ${
                    menuOpen
                        ? "opacity-100 visible"
                        : "opacity-0 invisible pointer-events-none"
                }`}
            >
                <div className="flex items-center justify-between px-6 py-6 border-b border-white/20">
                    <Link href="/" onClick={closeMenu} className="flex items-center gap-2">
                        <Snowflake size={32} className="text-[#f4f0bb]" />
                        <span className="text-2xl font-bold text-white tracking-tight">
                            Winter<span className="text-[#da2c38]">Trip</span>
                        </span>
                    </Link>

                    <button
                        onClick={closeMenu}
                        className="text-white hover:text-[#da2c38] transition"
                        aria-label="Close menu"
                    >
                        <X size={32} />
                    </button>
                </div>

                <div className="flex flex-1 flex-col items-center justify-center gap-10 px-6">
                    <Link
                        href="/orders"
                        onClick={closeMenu}
                        className="relative text-white text-2xl font-semibold hover:text-[#f4f0bb] transition flex items-center gap-3"
                    >
                        <img
                            src="/shopping-cart.svg"
                            alt=""
                            className="w-7 h-7 brightness-0 invert"
                        />
                        My Cart
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#da2c38] text-white text-xs">
                            {totalQuantity}
                        </span>
                    </Link>

                    <Link
                        href="/"
                        onClick={closeMenu}
                        className="text-white text-3xl font-bold hover:text-[#f4f0bb] transition"
                    >
                        Home
                    </Link>

                    <Link
                        href="/#about"
                        onClick={closeMenu}
                        className="text-white text-3xl font-bold hover:text-[#f4f0bb] transition"
                    >
                        About Us
                    </Link>

                    <Link
                        href="/trips"
                        onClick={closeMenu}
                        className="bg-[#da2c38] text-white text-xl font-semibold px-10 py-4 rounded-full hover:bg-[#b91f2b] transition"
                    >
                        Book Trip
                    </Link>
                </div>

                <div className="text-center text-[#f4f0bb] py-6 text-sm border-t border-white/20">
                    Make unforgettable winter memories ❄️
                </div>
            </div>
        </>
    );
}