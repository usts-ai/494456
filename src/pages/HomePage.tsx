import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Association from '../components/Association';
import Poles from '../components/Poles';
import Formations from '../components/Formations';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a1f0e] antialiased">
      <Header />
      <main>
        <Hero />
        <Association />
        <Poles />
        <Formations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
