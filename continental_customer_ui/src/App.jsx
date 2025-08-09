import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Amenities from "./components/Amenities";
import Rooms from "./components/Rooms";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

const App = () => (
  <>
    <Navbar />
    <main className="pt-16"> {/* padding top to avoid navbar overlap */}
      <HeroSection />
      <Amenities />
      <Rooms />
      <Testimonials />
      <Footer />
    </main>
  </>
);

export default App;
