import React from 'react';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import Customers from './components/Customers';
import About from './components/About';
import Offer from './components/Offer';
import Downsell from './components/Downsell';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-dark-navy text-gray-200 font-sans antialiased">
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <UseCases />
        <Customers />
        <About />
        <Offer />
        <Downsell />
      </main>
      <Footer />
    </div>
  );
};

export default App;