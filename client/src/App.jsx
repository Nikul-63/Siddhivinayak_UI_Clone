import React from 'react';
import TopBar from './components/TopBar';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import FeatureStrip from './components/FeatureStrip';
import DivisonGallery from './components/DivisionGallery';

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
      </main>
      <DivisonGallery/>
    </div>
  )
}

export default App;