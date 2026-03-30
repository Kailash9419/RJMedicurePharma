import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import StickyWhatsAppButton from './components/StickyWhatsAppButton';
import HeroSection from './components/HeroSection';
import AtHomeTreatmentGrid from './components/AtHomeTreatmentGrid';
import TrustSignals from './components/TrustSignals';
import QuickUpload from './components/QuickUpload';
import InteractiveServiceForm from './components/InteractiveServiceForm';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow">
        <HeroSection />
        <TrustSignals />
        <InteractiveServiceForm />
        <AtHomeTreatmentGrid />
        <QuickUpload />
      </main>

      <StickyWhatsAppButton />
      <Footer />
    </div>
  );
}

export default App;
