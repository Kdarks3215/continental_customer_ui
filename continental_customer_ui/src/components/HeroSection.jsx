import React from "react";
import continental from "../assets/continental.jpg";

const HeroSection = () => (
  <section className="relative w-full h-[70vh]">
    {/* Blurred background image */}
    <div
      className="absolute inset-0 bg-cover bg-center filter blur-sm scale-105"
      style={{ backgroundImage: `url(${continental})` }}
      aria-hidden="true"
    ></div>

    {/* Overlay with opacity */}
    <div className="absolute inset-0 bg-black bg-opacity-50"></div>

    {/* Centered text */}
    <div className="relative z-10 flex items-center justify-center h-full px-4 text-center text-white">
      <div>
        <h1 className="text-4xl font-bold mb-4">
          Welcome to Continental Hotels
        </h1>
        <p className="text-lg mb-6">
          Experience luxury and comfort like never before
        </p>
        <a
          href="#rooms"
          className="bg-primary text-white py-2 px-6 rounded-full text-lg"
        >
          Explore Our Rooms
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
