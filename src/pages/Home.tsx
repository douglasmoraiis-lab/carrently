import React from "react";
import HeroSplitScreen from "../components/Header";
import BookingForm from "../components/BookingForm";
import Footer from "../components/footer";
import Carousel from "../components/carousel";

const HomePage: React.FC = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <HeroSplitScreen />

      <div className="relative z-20 -mt-24 px-4">
        <BookingForm />
      </div>

      <Carousel />

      <Footer />
    </div>
  );
};
export default HomePage;