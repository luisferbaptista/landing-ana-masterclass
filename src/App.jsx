import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import ProgramOverview from './components/ProgramOverview';
import PricingFAQ from './components/PricingFAQ';
import UrgencyBooking from './components/UrgencyBooking';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center overflow-x-hidden">
      <Navbar />
      
      <main className="w-full flex flex-col items-center">
        {/* Entry Point / Landing */}
        <Hero />
        
        {/* Marketing / Pain Points */}
        <ProblemSolution />
        
        {/* Course Syllabus */}
        <section className="w-full py-16 bg-slate-50 flex justify-center border-y border-slate-200">
          <ProgramOverview />
        </section>
        
        {/* Urgency & Social Proof block */}
        <UrgencyBooking />
        
        {/* Pricing & FAQ */}
        <PricingFAQ />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;