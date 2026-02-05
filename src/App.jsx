import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Solutions from './components/Solutions';
import News from './components/News';
import Partners from './components/Partners';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Solutions />
      <News />
      <Partners />
      <Contact />
    </div>
  );
}

export default App;
