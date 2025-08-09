import React from "react";
import restaurant from "../assets/restaurant.jpg";
import gym from "../assets/gym.jpg";

const amenitiesData = [
  {
    title: "Fine Dining",
    description: "Enjoy gourmet meals at our restaurant.",
    image: restaurant,
  },
  {
    title: "Spa & Wellness",
    description: "Rejuvenate with our spa services.",
    image: gym,
  },
];

const Amenities = () => (
  <section id="amenities" className="py-16 bg-light">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-8">Our Amenities</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {amenitiesData.map((amenity, index) => (
          <div
            key={index}
            className="p-6 bg-white shadow-lg rounded-lg cursor-pointer hover:scale-105 transition-transform"
          >
            <img
              src={amenity.image}
              alt={amenity.title}
              className="w-full h-48 object-cover rounded-t-lg mb-4"
              loading="lazy"
            />
            <h3 className="text-xl font-semibold mb-2">{amenity.title}</h3>
            <p>{amenity.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Amenities;
