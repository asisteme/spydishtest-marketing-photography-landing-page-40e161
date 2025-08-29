import React from 'react';
import Header from '../sections/Header';
import ForDiners from '../sections/ForDiners';
import ForRestaurants from '../sections/ForRestaurants';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <ForDiners />
        <ForRestaurants />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
