import { Snowflake, Heart } from "lucide-react";
import Link from "next/link";

export default function Footer() {

    return (
      <footer className="bg-[#174936] text-white px-6 md:px-16 pt-16 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-white/15">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-5">
                <Snowflake size={30} className="text-[#f4f0bb]" />
                <span className="text-2xl font-bold">
                  Winter<span className="text-[#da2c38]">Trip</span>
                </span>
              </Link>

              <p className="text-white/60 leading-relaxed max-w-sm">
                Creating magical winter adventures and unforgettable
                memories with the people who matter most.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-5">Quick Links</h3>
              <div className="flex flex-col gap-3 text-white/60">
                <Link href="/" className="hover:text-[#f4f0bb] transition">
                  Home
                </Link>
                <Link href="#about" className="hover:text-[#f4f0bb] transition">
                  About Us
                </Link>
                <Link href="/trips" className="hover:text-[#f4f0bb] transition">
                  Book a Trip
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-5">Stay Connected</h3>
              <p className="text-white/60 mb-5">
                Follow our journey and discover the magic of winter.
              </p>

              <div className="flex gap-4">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#da2c38] transition"
                >
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#da2c38] transition"
                >
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#da2c38] transition"
                >
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-sm text-white/50">
            <p>
              © 2026 WinterTrip. All rights reserved.
            </p>

            <p className="flex items-center gap-2">
              Made with
              <Heart size={14} className="text-[#da2c38]" />
              for unforgettable memories.
            </p>
          </div>
        </div>
      </footer>
    );
}