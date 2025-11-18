import React from "react";
import carImage from "../assets/red-mazda-car-8hq 2.png";
import NavBar from "../components/Navbar";
import Footer from "../components/footer";
import bgGroud from "../assets/Group.png";

const WhyChooseUs: React.FC = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <NavBar />

      {/* Logo */}
      <h1 className="absolute top-6 left-6 sm:top-8 sm:left-16 text-xl sm:text-2xl font-bold text-gray-800 cursor-pointer">
        car<span className="text-red-600">Rentify</span>
        <div className="h-0.5 w-6 sm:w-8 bg-red-600 mt-1"></div>
      </h1>

      {/* Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-16 py-12 sm:py-20 mt-20 flex-1 mb-16 gap-12 lg:gap-0">
        {/* Left Side: Car Image & Shapes */}
        <div className="relative w-full lg:w-1/2 flex justify-center items-center">
          <div className="absolute w-[70%] sm:w-[80%] h-[70%] sm:h-[80%] bg-red-600 rotate-[25deg] -z-10 rounded-lg"></div>
          <div className="absolute w-[75%] sm:w-[85%] h-[75%] sm:h-[85%] border-8 border-red-500 rounded-full -z-20"></div>
          <div className="absolute w-[80%] sm:w-[90%] h-[80%] sm:h-[90%] border-8 border-blue-500 rounded-full -z-30"></div>

          <div className="relative w-full flex justify-center items-center">
            <div className="absolute left-[-12%] z-0">
              <img
                src={bgGroud}
                alt="Fundo decorativo"
                className="w-[70%] sm:w-[90%] max-w-3xl"
              />
            </div>
            <img
              src={carImage}
              alt="Mazda6"
              className="relative w-[70%] sm:w-[80%] max-w-xl drop-shadow-2xl z-10 left-[-12%]"
            />
          </div>
        </div>
        {/* Right Side: Text */}
        <div className="w-full lg:w-1/2 lg:pl-16 text-center lg:text-left px-2 sm:px-0">
          <h3 className="text-red-600 font-medium tracking-wide mb-2">
            WHY CHOOSE US
          </h3>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Best Car Rental Services</h2>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">
            We provide the best classic services as below
          </p>

          <div className="space-y-6 max-w-lg mx-auto lg:mx-0">
            <div>
              <h4 className="font-semibold text-lg">24/7 Customer Support</h4>
              <p className="text-gray-600 text-sm sm:text-base">
                We keep our valued customers happy and provide 24/7 customer
                support.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg">Best Price Guarantee</h4>
              <p className="text-gray-600 text-sm sm:text-base">
                We are committed to the best prices and ensure you for it.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg">All Locations in Tanzania</h4>
              <p className="text-gray-600 text-sm sm:text-base">
                We provide our services at each and every place all over Dar es
                Salaam.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
export default WhyChooseUs;