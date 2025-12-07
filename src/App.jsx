import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import MissionVision from './components/MissionVision';
import Achievements from './components/Achievements';
import FAQ from './components/FAQ';
import Registration from './components/Registration';
import Events from './components/Events';
import Team from './components/Team';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <MissionVision />
      <Achievements />
      <FAQ />
      <Registration />
      <Events />
      <Team />
      <Footer />
    </div>
  );
}

export default App;