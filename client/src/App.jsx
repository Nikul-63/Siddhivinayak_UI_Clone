import React from 'react';
import TopBar from './components/TopBar';
import NavBar from './components/NavBar';
import Hero from './components/Hero';

const App = () => {
  return (
    <div>
      <header className="w-full relative z-50">
        <TopBar/>
        <NavBar/>
      </header>
      <main className="w-full flex-grow">
        <Hero/>
      </main>
    </div>
  )
}

export default App;