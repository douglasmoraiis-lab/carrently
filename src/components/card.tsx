import React from "react";

interface CarCardProps {
  image: string;
  name: string;
  features: string[];
}

const CarCard: React.FC<CarCardProps> = ({ image, name, features }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-xs sm:w-72 flex flex-col items-center hover:shadow-lg transition">
      <img src={image} alt={name} className="w-40 sm:w-52 mb-4" />
      <h2 className="text-lg sm:text-xl font-bold mb-4 text-center">{name}</h2>
      
      <ul className="space-y-2 mb-4 text-sm sm:text-base">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="text-blue-500 text-xl">✔</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-md transition w-full">
        Rent Now
      </button>
    </div>
  );
};

export default CarCard;
