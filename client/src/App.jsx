import React from 'react';
import TopBar from './components/TopBar';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import FeatureStrip from './components/FeatureStrip';
import DivisonGallery from './components/DivisionGallery';
import AboutSection from './components/AboutSection';
import StatsBanner from './components/StatsBanner';
import ServicesSection from './components/ServicesSection';
import AdhesiveSection from './components/AdhesiveSection';
import MaintenanceProducts from './components/MaintenanceProducts';
import ExpertSection from './components/ExpertSection';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';
import PartnerSection from './components/PartnerSection';

const App = () => {
  return (
    <div>
      <header className="w-full relative z-50">
        <TopBar/>
        <NavBar/>
      </header>
      <main className="w-full flex-grow">
        <Hero/>
        <FeatureStrip/>
        <DivisonGallery/>
        <AboutSection/>
        <StatsBanner/>
        <ServicesSection/>
        <AdhesiveSection/>
        <MaintenanceProducts/>
        <ExpertSection/>
        <PartnerSection />
        <ContactSection/>
      </main>
      <Footer/>
    </div>
  )
}

export default App;