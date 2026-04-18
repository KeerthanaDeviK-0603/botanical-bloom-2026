// App.js — Root component: assembles all sections
import React from 'react';
import PetalLayer  from './components/PetalLayer';
import Hero        from './components/Hero';
import About       from './components/About';
import Details     from './components/Details';
import Highlights  from './components/Highlights';
import Schedule    from './components/Schedule';
import RSVPForm    from './components/RSVPForm';
import Footer      from './components/Footer';
import ScrollReveal from './components/ScrollReveal';

function App() {
  return (
    <>
      {/* Floating petals (fixed, behind everything) */}
      <PetalLayer />

      {/* Page sections */}
      <Hero />
      <About />

      <ScrollReveal>
        <Details />
      </ScrollReveal>

      <ScrollReveal>
        <Highlights />
      </ScrollReveal>

      <ScrollReveal>
        <Schedule />
      </ScrollReveal>

      <RSVPForm />
      <Footer />
    </>
  );
}

export default App;
