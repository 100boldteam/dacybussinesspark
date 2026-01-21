import React, { useState } from 'react';
import { CurtainReveal } from './components/CurtainReveal';
import { VideoBackground } from './components/VideoBackground';
import { EventDetails } from './components/EventDetails';
import { RegistrationModal } from './components/RegistrationModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-brand-black text-white selection:bg-brand-red selection:text-white">
      {/* The Background Video Layer - Fixed position */}
      <VideoBackground />

      {/* The Scrollable Content Layer */}
      <main className="relative z-10">
        
        {/* The Curtain Effect Section (Takes up 200vh height for scroll effect) */}
        <CurtainReveal />

        {/* The Event Content that appears after the curtain opens */}
        <EventDetails onRegister={() => setIsModalOpen(true)} />
        
      </main>

      {/* Floating CTA for Mobile (Optional, ensures access if they scroll past button) */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-14 h-14 bg-brand-red rounded-full flex items-center justify-center shadow-lg text-white font-bold"
          >
            RSVP
          </button>
      </div>

      {/* Registration Modal */}
      <RegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default App;