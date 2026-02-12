
import React, { useState } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import AboutSection from './components/AboutSection.tsx';
import ActivitiesSection from './components/ActivitiesSection.tsx';
import LeadershipSection from './components/LeadershipSection.tsx';
import NewsSection from './components/NewsSection.tsx';
import Footer from './components/Footer.tsx';
import GeminiAssistant from './components/GeminiAssistant.tsx';
import MembershipForm from './components/MembershipForm.tsx';

const App: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleOfficeContact = () => {
    window.location.href = "mailto:info@jamaat-e-islami.org?subject=যোগাযোগের আবেদন";
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <AboutSection />
        
        <ActivitiesSection />
        
        <LeadershipSection />
        
        <NewsSection />
        
        <section id="contact" className="py-20 bg-green-900 text-white scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">আমাদের সাথে যুক্ত হোন</h2>
            <p className="text-xl mb-10 text-green-100">
              ইসলামের সঠিক জ্ঞানের প্রচার এবং সমাজের সেবায় নিজেকে নিয়োজিত করতে আজই আমাদের কর্মী বা সমর্থক হিসেবে নিবন্ধন করুন।
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => setIsFormOpen(true)}
                className="bg-white text-green-900 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all active:scale-95"
              >
                অনলাইন ফরম পূরণ করুন
              </button>
              <button 
                onClick={handleOfficeContact}
                className="border border-white/40 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all active:scale-95"
              >
                সরাসরি অফিস যোগাযোগ
              </button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      {/* Modals and Overlays */}
      <MembershipForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      <GeminiAssistant />
    </div>
  );
};

export default App;
