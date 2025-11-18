import React from 'react';
import Header from './components/Header';
import './index.css';
import BookingForm from './components/BookingForm';
import Footer from './components/footer';
import Carousel from './components/carousel';

const App: React.FC = () => {
  return (
    <div className="font-sans bg-gray-100 min-h-screen flex flex-col">
      {/* Hero/Header */}
      <Header />

      {/* Booking Form */}
      <div className="relative z-20 -mt-20 sm:-mt-24 px-4">
        <BookingForm />
      </div>

      {/* Carousel Section */}
      <section className="mt-16 sm:mt-24">
        <Carousel />
      </section>

      {/* Footer */}
      <Footer />

      <main></main>
    </div>
  );
};

export default App;
