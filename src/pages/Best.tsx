import React from "react";
import NavBar from "../components/Navbar";
import CarCard from "../components/card";

import blackCar from "../assets/black-car.png";
import redCar from "../assets/red-car.png";
import whiteCar from "../assets/white-car.png";
import Footer from "../components/footer";

const BestService: React.FC = () => {
  const cars = [
    {
      image: blackCar,
      name: "Toyota Corolla T-20",
      features: [
        "Air Conditioned",
        "Bluetooth Sound System",
        "Sunroof Available",
      ],
    },
    {
      image: redCar,
      name: "Toyota Camry",
      features: [
        "Air Conditioned",
        "Bluetooth Sound System",
        "Sunroof Available",
      ],
    },
    {
      image: whiteCar,
      name: "White BMW-M5",
      features: [
        "Air Conditioned",
        "Bluetooth Sound System",
        "Sunroof Available",
      ],
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <NavBar />

      <div className="absolute top-6 left-6 sm:top-8 sm:left-16 text-xl sm:text-2xl font-bold text-gray-800 cursor-pointer">
        car<span className="text-red-600">Rentify</span>
        <div className="h-0.5 w-6 sm:w-8 bg-red-600 mt-1"></div>
      </div>

      <div className="flex flex-col items-center justify-center flex-grow text-center px-4 pt-32 sm:pt-48">
        <h1 className="text-red-600 hover:text-black text-lg sm:text-xl font-semibold mb-2">
          BEST SERVICES
        </h1>
        <h2 className="text-gray-800 text-2xl sm:text-3xl font-bold mb-2">
          Most Popular Car Rental Deals
        </h2>
        <p className="text-gray-600 mb-8 text-sm sm:text-base max-w-lg">
          Explore below our best car services experience like never before
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car, index) => (
            <CarCard key={index} {...car} />
          ))}
        </div>
      </div>

      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
};
export default BestService;