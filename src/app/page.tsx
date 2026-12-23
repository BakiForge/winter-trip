import {
  Snowflake,
  ArrowRight,
  Heart,
  Compass,
  Sparkles,
} from "lucide-react";
import Footer from "./components/Footer";
import Link from "next/link";

export default async function Home() {

  await new Promise((resolve) => setTimeout(resolve, 600));
  
  return (
     <main className="min-h-screen bg-[#f4f0bb] text-[#226f54]">

      <section className="relative min-h-[750px] h-screen flex items-end overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="images\Screenshot 2026-12-23 153616.png"
        >
          <source
            src="hero.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-16 pb-24 md:pb-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-white/40 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8">
              <Sparkles size={16} className="text-[#f4f0bb]" />
              <span className="text-white text-sm tracking-wide">
                Make this holiday unforgettable
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              A Winter to
              <span className="block text-[#da2c38]">
                Remember.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl mb-9">
              Take your loved ones on an unforgettable New Year’s adventure.
            </p>

            <Link
              href="/trips"
              className="inline-flex items-center gap-3 bg-[#da2c38] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#b91f2b] hover:scale-105 transition-all"
            >
              Book Your Trip
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 right-10 hidden md:flex items-center gap-3 text-white/80 text-sm">
          <Snowflake size={18} />
          <span>Celebrate the magic of winter</span>
        </div>
      </section>

      <section id="about" className="py-24 md:py-32 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#da2c38] uppercase tracking-[0.25em] text-sm font-bold">
                Our Story
              </span>

              <h2 className="text-4xl md:text-5xl font-bold mt-5 mb-7 leading-tight">
                More Than Just a Trip.
                <span className="block text-[#da2c38]">
                  It's a Memory.
                </span>
              </h2>

              <p className="text-[#226f54]/80 text-lg leading-relaxed mb-6">
                WinterTrip started with a simple idea: the best moments
                in life are the ones we share with the people we love.
              </p>

              <p className="text-[#226f54]/80 text-lg leading-relaxed mb-9">
                Our journey is all about bringing people together,
                creating unforgettable winter experiences, and making
                every holiday season a little more magical. We believe
                every family deserves a journey worth remembering.
              </p>

              <Link
                href="/trips"
                className="inline-flex items-center gap-3 bg-[#226f54] text-white px-7 py-4 rounded-full font-semibold hover:bg-[#18543e] transition"
              >
                Discover Our Trips
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -top-5 -right-5 w-32 h-32 bg-[#da2c38] rounded-2xl -z-10" />

              <img
                src="/images/family.jpg"
                alt="Family enjoying a magical winter holiday"
                className="w-full h-[480px] object-cover rounded-3xl shadow-xl"
              />

              <div className="absolute -bottom-7 -left-6 bg-white p-6 rounded-2xl shadow-lg max-w-[230px]">
                <div className="flex items-center gap-2 mb-2">
                  <Heart size={22} className="text-[#da2c38]" />
                  <span className="font-bold text-[#226f54]">
                    Winter Trip
                  </span>
                </div>
                <p className="text-sm text-[#226f54]/70">
                  Creating moments that stay with you forever.
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 mt-32">
            <div className="text-center p-8 rounded-2xl bg-white/50 cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-[#226f54] flex items-center justify-center mx-auto mb-5">
                <Heart size={26} className="text-[#f4f0bb]" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Togetherness
              </h3>
              <p className="text-[#226f54]/70 leading-relaxed">
                Bringing your loved ones closer through shared adventures.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white/50 cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-[#da2c38] flex items-center justify-center mx-auto mb-5">
                <Compass size={26} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Adventure
              </h3>
              <p className="text-[#226f54]/70 leading-relaxed">
                Discovering beautiful winter destinations and new experiences.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white/50 cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-[#226f54] flex items-center justify-center mx-auto mb-5">
                <Sparkles size={26} className="text-[#f4f0bb]" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Memories
              </h3>
              <p className="text-[#226f54]/70 leading-relaxed">
                Turning ordinary holidays into extraordinary memories.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="book"
        className="relative py-24 px-6 text-center bg-[#226f54] overflow-hidden"
      >
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -right-20 w-80 h-80 rounded-full bg-white/5" />

        <div className="relative max-w-3xl mx-auto">
          <Snowflake
            size={42}
            className="text-[#f4f0bb] mx-auto mb-6"
          />

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Your Winter Story Starts Here.
          </h2>

          <p className="text-white/75 text-lg mb-9">
            Give your family the gift of unforgettable moments.
            Let's make this New Year magical.
          </p>

          <Link
            href="/trips"
            className="inline-flex items-center gap-3 bg-[#da2c38] text-white px-9 py-4 rounded-full font-bold hover:bg-[#b91f2b] transition"
          >
            Book Your Adventure
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

     <Footer />
    </main>
  );

}