// Schedule.js — Timeline of festival events
import React from 'react';

const EVENTS = [
  {
    time: '10 May · Sunday',
    name: 'Grand Opening Ceremony',
    desc: 'Ribbon-cutting, traditional lamp lighting & floral carpet unveiling at 9 am.',
  },
  {
    time: '11 – 12 May',
    name: 'Bloom Competition & Judging',
    desc: 'Public entries welcome. Judging conducted by the Botanical Society of India.',
  },
  {
    time: '13 May · Wednesday',
    name: 'Heritage Herb Symposium',
    desc: 'Academic talks on Siddha medicinal flora & conservation by leading botanists.',
  },
  {
    time: '14 – 15 May',
    name: 'Art & Culture Weekend',
    desc: 'Ikebana workshops, floral photography contest & evening classical concerts.',
  },
  {
    time: '16 May · Saturday',
    name: 'Award Ceremony & Farewell',
    desc: 'Prize distribution, nursery bazaar finale & grand procession through the garden.',
  },
];

function Schedule() {
  return (
    <section className="schedule">
      <div className="schedule-inner">
        <p className="section-eyebrow" style={{ color: 'var(--rose)' }}>Day-by-Day</p>
        <h2 className="section-title">Festival <em>Schedule</em></h2>

        <div className="timeline">
          {EVENTS.map((ev) => (
            <div className="timeline-item" key={ev.time}>
              <div className="tl-dot" />
              <div className="tl-content">
                <div className="tl-time">{ev.time}</div>
                <div className="tl-name">{ev.name}</div>
                <div className="tl-desc">{ev.desc}</div>
              </div>
              {/* Spacer keeps odd/even alternation layout intact */}
              <div style={{ flex: 1 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Schedule;
