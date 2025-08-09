import React from "react";
import suites from "../assets/suites.jpg";

const roomsData = [
  {
    name: "Deluxe Suites",
    description: "Spacious suites with premium amenities.",
    image: suites,
  },
  // Add more rooms here if you want
];

const Rooms = () => (
  <section id="rooms" className="py-16">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-8">Our Rooms</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {roomsData.map((room, index) => (
          <div
            key={index}
            className="p-6 bg-white shadow-lg rounded-lg cursor-pointer hover:scale-105 transition-transform"
          >
            <img
              src={room.image}
              alt={room.name}
              className="w-full h-48 object-cover rounded-t-lg mb-4"
              loading="lazy"
            />
            <h3 className="text-xl font-semibold mb-2">{room.name}</h3>
            <p>{room.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Rooms;
