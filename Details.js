// Details.js — Event detail cards (dates, timings, venue, entry)
import React from 'react';

// Each card's data defined as a constant array so adding/editing is easy
const DETAILS = [
  {
    icon: '🌸',
    label: 'Dates',
    value: <>10 – 16 May<br />2026</>,
    sub: 'Seven days of bloom',
  },
  {
    icon: '🕗',
    label: 'Timings',
    value: '7:00 am – 9:00 pm',
    sub: 'Daily (last entry 8:30 pm)',
  },
  {
    icon: '📍',
    label: 'Venue',
    value: 'Auroville Botanical Garden',
    sub: 'Pondicherry – 605 101',
  },
  {
    icon: '🎟',
    label: 'Entry',
    value: <>₹ 150 Adults<br />₹ 75 Children</>,
    sub: 'Free for children under 5',
  },
];

function Details() {
  return (
    <section className="details">
      <div className="details-grid">
        {DETAILS.map((d) => (
          <div className="detail-card" key={d.label}>
            <span className="detail-icon">{d.icon}</span>
            <div className="detail-label">{d.label}</div>
            <div className="detail-value">{d.value}</div>
            <div className="detail-sub">{d.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Details;
