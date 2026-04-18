// Highlights.js — Festival highlights grid
import React from 'react';

const HIGHLIGHTS = [
  { icon: '🌺', title: 'Floral Exhibitions',   desc: 'Over 600 curated species from across South Asia arranged in breathtaking themed pavilions.' },
  { icon: '🏆', title: 'Bloom Competition',    desc: 'Amateur and professional gardeners compete in categories judged by botanical experts.' },
  { icon: '🎨', title: 'Floral Art & Ikebana', desc: 'Live demonstrations of Japanese Ikebana, rangoli and floral carpet weaving by master artists.' },
  { icon: '🌿', title: 'Heritage Herb Walk',   desc: 'Guided heritage walks through rare Siddha medicinal plant collections every morning at 8 am.' },
  { icon: '🎵', title: 'Evening Concerts',     desc: 'Classical Carnatic and Hindustani performances under starlit canopies on select evenings.' },
  { icon: '🌱', title: 'Nursery Bazaar',       desc: 'Take a piece of the garden home — rare saplings, seeds and botanical artisanal crafts for sale.' },
];

function Highlights() {
  return (
    <section className="highlights">
      <p className="section-eyebrow">What awaits you</p>
      <h2 className="section-title">Festival <em>Highlights</em></h2>
      <div className="highlights-grid">
        {HIGHLIGHTS.map((h) => (
          <div className="highlight-item" key={h.title}>
            <span className="hi-icon">{h.icon}</span>
            <div className="hi-title">{h.title}</div>
            <p className="hi-desc">{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Highlights;
