import React from "react";

const testimonialsData = [
  { name: "John Doe", feedback: "An unforgettable experience!" },
  { name: "Jane Smith", feedback: "Exceptional service and comfort." },
  { name: "Samuel Lee", feedback: "A perfect getaway in Accra." },
];

const Testimonials = () => (
  <section id="testimonials" className="py-16 bg-light">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-8">Guest Testimonials</h2>
      <div className="space-y-8">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="p-6 bg-white shadow-lg rounded-lg"
          >
            <p className="italic">"{testimonial.feedback}"</p>
            <p className="font-semibold mt-4">- {testimonial.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
