/* trunk-ignore-all(prettier) */
import React from "react";
import porscheImage from "../assets/porsche.png";

import NavBar from "../components/Navbar";
import Footer from "../components/footer";
import BookingForm from "../components/BookingForm";

const Register: React.FC = () => (
  <div className="bg-white min-h-screen flex flex-col">
    <h2 className="absolute top-6 left-6 sm:top-8 sm:left-16 text-xl sm:text-2xl font-bold text-gray-800 cursor-pointer z-10">
      car<span className="text-red-600">Rentify</span>
      <div className="h-0.5 w-6 sm:w-8 bg-red-600 mt-1"></div>
    </h2>

    <NavBar />

    <div className="relative flex flex-col items-center justify-center flex-grow">
      <div className="absolute inset-0 z-0">
        <img
          src={porscheImage}
          alt="Carro esportivo azul"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center w-full px-4 py-20">
        <h1 className="text-white text-center text-3xl sm:text-5xl font-bold mb-10">
          Find Your Next Long <br /> Drive Now!
        </h1>
        <div className="w-full max-w-4xl">
          <BookingForm />
        </div>
      </div>
    </div>

    <Footer />
  </div>
);
export default Register;