import React from "react";
import continental from "../assets/continental.jpg";

const HeroSection = () => (
  <section className="hero-section relative w-full">
    {/* Blurred background image */}
    <div
      className="absolute inset-0 bg-cover bg-center filter blur-sm scale-105 brightness-110"
      style={{ backgroundImage: `url(${continental})` }}
      aria-hidden="true"
    ></div>

    {/* Bright overlay for lively feel */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#FF6F61]/70 via-[#FFD166]/50 to-[#06D6A0]/70"></div>

    {/* Centered text */}
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
      <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
        Welcome to Continental Hotels
      </h1>
      <p className="text-xl mb-8 drop-shadow-md max-w-xl">
        Experience vibrant luxury and unmatched comfort in the heart of Ghana.
      </p>
      <a
        href="#rooms"
        className="bg-[#FF6F61] hover:bg-[#e65b4f] transition-colors text-white py-3 px-8 rounded-full text-lg font-semibold shadow-lg"
      >
        Explore Our Rooms
      </a>
    </div>
  </section>
);

export default HeroSection;
