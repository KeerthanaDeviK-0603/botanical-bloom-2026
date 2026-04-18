// Hero.js — Full-screen hero section with corner SVG florals
import React from 'react';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-deco">
        {/* Concentric rings */}
        <div className="ring ring-1" />
        <div className="ring ring-2" />
        <div className="ring ring-3" />

        {/* TOP-LEFT: Rose vine */}
        <svg className="corner-svg tl" width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 8 C20 8 28 20 28 38 C28 56 18 68 30 82 C40 94 56 90 68 100" stroke="#4a6741" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
          <path d="M28 48 C38 42 50 44 58 36" stroke="#4a6741" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M20 28 C28 20 40 18 50 10" stroke="#7a8c6e" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <ellipse cx="46" cy="86" rx="9" ry="17" fill="#7a8c6e" opacity=".75" transform="rotate(-40 46 86)"/>
          <path d="M38 95 C42 88 50 84 54 78" stroke="#4a6741" strokeWidth=".7" fill="none"/>
          <ellipse cx="52" cy="40" rx="7" ry="14" fill="#7a8c6e" opacity=".65" transform="rotate(20 52 40)"/>
          <ellipse cx="48" cy="12" rx="5" ry="11" fill="#4a6741" opacity=".6" transform="rotate(-15 48 12)"/>
          <circle cx="62" cy="32" r="11" fill="#e8c4b0" opacity=".9"/>
          <ellipse cx="62" cy="23" rx="5" ry="8" fill="#d4896a" opacity=".85" transform="rotate(-10 62 23)"/>
          <ellipse cx="70" cy="28" rx="5" ry="8" fill="#c4614a" opacity=".8" transform="rotate(40 70 28)"/>
          <ellipse cx="68" cy="38" rx="5" ry="7" fill="#d4896a" opacity=".75" transform="rotate(80 68 38)"/>
          <ellipse cx="54" cy="36" rx="4" ry="7" fill="#e8c4b0" opacity=".8" transform="rotate(-50 54 36)"/>
          <ellipse cx="56" cy="26" rx="4" ry="7" fill="#c4614a" opacity=".7" transform="rotate(10 56 26)"/>
          <circle cx="62" cy="32" r="5" fill="#b8893a"/>
          <circle cx="62" cy="32" r="2.5" fill="#f5efe6"/>
          <ellipse cx="68" cy="100" rx="4" ry="7" fill="#e8c4b0" opacity=".8"/>
          <ellipse cx="68" cy="100" rx="3" ry="5" fill="#c4614a" opacity=".7"/>
          <circle cx="34" cy="60" r="1.5" fill="#b8893a" opacity=".5"/>
          <circle cx="42" cy="70" r="1.2" fill="#b8893a" opacity=".4"/>
          <circle cx="22" cy="42" r="1.5" fill="#b8893a" opacity=".5"/>
          <circle cx="8" cy="8" r="3" fill="#b8893a" opacity=".7"/>
        </svg>

        {/* TOP-RIGHT: Lotus vine */}
        <svg className="corner-svg tr" width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M142 8 C130 8 118 18 112 32 C106 48 110 64 100 76 C90 88 76 88 66 100" stroke="#4a6741" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
          <path d="M112 42 C102 36 90 38 82 30" stroke="#4a6741" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M124 22 C118 14 106 10 96 6" stroke="#7a8c6e" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <ellipse cx="98" cy="84" rx="9" ry="17" fill="#7a8c6e" opacity=".75" transform="rotate(40 98 84)"/>
          <path d="M106 92 C102 86 96 82 92 76" stroke="#4a6741" strokeWidth=".7" fill="none"/>
          <ellipse cx="92" cy="34" rx="7" ry="14" fill="#7a8c6e" opacity=".65" transform="rotate(-20 92 34)"/>
          <ellipse cx="96" cy="8" rx="5" ry="11" fill="#4a6741" opacity=".6" transform="rotate(15 96 8)"/>
          <circle cx="82" cy="27" r="11" fill="#e8c4b0" opacity=".9"/>
          <ellipse cx="82" cy="17" rx="5" ry="8" fill="#e8c4b0" opacity=".9"/>
          <ellipse cx="73" cy="22" rx="5" ry="8" fill="#d4896a" opacity=".85" transform="rotate(-40 73 22)"/>
          <ellipse cx="75" cy="34" rx="5" ry="7" fill="#c4614a" opacity=".75" transform="rotate(-80 75 34)"/>
          <ellipse cx="90" cy="34" rx="5" ry="7" fill="#d4896a" opacity=".8" transform="rotate(80 90 34)"/>
          <ellipse cx="91" cy="22" rx="4" ry="7" fill="#e8c4b0" opacity=".8" transform="rotate(40 91 22)"/>
          <circle cx="82" cy="27" r="5" fill="#b8893a"/>
          <circle cx="82" cy="27" r="2.5" fill="#f5efe6"/>
          <ellipse cx="66" cy="100" rx="4" ry="7" fill="#e8c4b0" opacity=".8"/>
          <ellipse cx="66" cy="100" rx="3" ry="5" fill="#c4614a" opacity=".7"/>
          <circle cx="106" cy="58" r="1.5" fill="#b8893a" opacity=".5"/>
          <circle cx="118" cy="34" r="1.5" fill="#b8893a" opacity=".5"/>
          <circle cx="142" cy="8" r="3" fill="#b8893a" opacity=".7"/>
        </svg>

        {/* BOTTOM-LEFT: Hibiscus */}
        <svg className="corner-svg bl" width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 142 C8 128 18 118 30 110 C44 100 60 102 72 90 C84 78 82 62 94 50" stroke="#4a6741" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
          <path d="M40 106 C50 98 64 96 72 86" stroke="#7a8c6e" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M20 126 C28 132 40 136 52 136" stroke="#4a6741" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <ellipse cx="54" cy="96" rx="9" ry="17" fill="#7a8c6e" opacity=".75" transform="rotate(-50 54 96)"/>
          <path d="M48 104 C52 98 58 94 62 88" stroke="#4a6741" strokeWidth=".7" fill="none"/>
          <ellipse cx="68" cy="88" rx="7" ry="13" fill="#4a6741" opacity=".6" transform="rotate(30 68 88)"/>
          <ellipse cx="46" cy="134" rx="5" ry="10" fill="#7a8c6e" opacity=".6" transform="rotate(-5 46 134)"/>
          <ellipse cx="90" cy="52" rx="9" ry="13" fill="#c4614a" opacity=".85" transform="rotate(-30 90 52)"/>
          <ellipse cx="100" cy="44" rx="9" ry="13" fill="#d4896a" opacity=".8" transform="rotate(20 100 44)"/>
          <ellipse cx="104" cy="56" rx="8" ry="12" fill="#c4614a" opacity=".75" transform="rotate(70 104 56)"/>
          <ellipse cx="94" cy="64" rx="8" ry="12" fill="#e8c4b0" opacity=".8" transform="rotate(120 94 64)"/>
          <ellipse cx="82" cy="58" rx="8" ry="12" fill="#d4896a" opacity=".8" transform="rotate(-80 82 58)"/>
          <line x1="94" y1="56" x2="102" y2="48" stroke="#b8893a" strokeWidth="1.2"/>
          <circle cx="102" cy="48" r="3.5" fill="#b8893a"/>
          <circle cx="94" cy="56" r="6" fill="#f5efe6" opacity=".8"/>
          <ellipse cx="66" cy="90" rx="4" ry="6" fill="#e8c4b0" opacity=".85"/>
          <ellipse cx="66" cy="90" rx="3" ry="4.5" fill="#c4614a" opacity=".7"/>
          <circle cx="28" cy="114" r="1.5" fill="#b8893a" opacity=".5"/>
          <circle cx="18" cy="128" r="1.2" fill="#b8893a" opacity=".4"/>
          <circle cx="8" cy="142" r="3" fill="#b8893a" opacity=".7"/>
        </svg>

        {/* BOTTOM-RIGHT: Hibiscus */}
        <svg className="corner-svg br" width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M142 142 C126 138 114 124 104 110 C92 94 92 76 78 62 C66 50 50 50 38 38" stroke="#4a6741" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
          <path d="M96 106 C84 98 72 98 62 90" stroke="#7a8c6e" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M120 130 C116 138 106 142 94 142" stroke="#4a6741" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <ellipse cx="84" cy="80" rx="10" ry="19" fill="#7a8c6e" opacity=".75" transform="rotate(45 84 80)"/>
          <path d="M76 88 C80 82 86 78 90 72" stroke="#4a6741" strokeWidth=".8" fill="none"/>
          <ellipse cx="66" cy="94" rx="7" ry="14" fill="#4a6741" opacity=".65" transform="rotate(-25 66 94)"/>
          <path d="M60 100 C64 94 68 92 72 88" stroke="#4a6741" strokeWidth=".7" fill="none"/>
          <ellipse cx="98" cy="142" rx="5" ry="10" fill="#7a8c6e" opacity=".6" transform="rotate(8 98 142)"/>
          <path d="M44 44 C36 28 28 18 44 10 C60 18 52 28 44 44Z" fill="#c4614a" opacity=".9"/>
          <path d="M44 44 C60 36 72 30 76 46 C68 60 56 54 44 44Z" fill="#d4896a" opacity=".85"/>
          <path d="M44 44 C58 54 66 66 54 76 C40 72 38 58 44 44Z" fill="#c4614a" opacity=".85"/>
          <path d="M44 44 C30 56 18 62 12 48 C18 34 32 36 44 44Z" fill="#d4896a" opacity=".9"/>
          <path d="M44 44 C28 34 20 22 30 14 C42 14 46 28 44 44Z" fill="#e8c4b0" opacity=".85"/>
          <path d="M44 44 C42 34 42 24 44 14" stroke="#b8893a" strokeWidth=".6" fill="none" opacity=".5"/>
          <path d="M44 44 C52 38 62 36 72 40" stroke="#b8893a" strokeWidth=".6" fill="none" opacity=".5"/>
          <path d="M44 44 C50 52 54 62 52 72" stroke="#b8893a" strokeWidth=".6" fill="none" opacity=".5"/>
          <path d="M44 44 C36 52 26 56 16 52" stroke="#b8893a" strokeWidth=".6" fill="none" opacity=".5"/>
          <path d="M44 44 C36 36 28 24 28 16" stroke="#b8893a" strokeWidth=".6" fill="none" opacity=".4"/>
          <line x1="44" y1="44" x2="44" y2="22" stroke="#b8893a" strokeWidth="1.4" strokeLinecap="round"/>
          <circle cx="44" cy="20" r="2.5" fill="#b8893a"/>
          <circle cx="40" cy="25" r="1.8" fill="#b8893a"/>
          <circle cx="48" cy="25" r="1.8" fill="#b8893a"/>
          <circle cx="38" cy="30" r="1.5" fill="#b8893a" opacity=".8"/>
          <circle cx="50" cy="30" r="1.5" fill="#b8893a" opacity=".8"/>
          <circle cx="44" cy="44" r="7" fill="#f5efe6" opacity=".95"/>
          <circle cx="44" cy="44" r="4" fill="#b8893a"/>
          <circle cx="44" cy="44" r="2" fill="#f5efe6"/>
          <path d="M62 90 C58 84 58 78 62 74" stroke="#4a6741" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <ellipse cx="62" cy="72" rx="4" ry="7" fill="#d4896a" opacity=".85"/>
          <ellipse cx="62" cy="68" rx="3" ry="4" fill="#c4614a" opacity=".8"/>
          <path d="M58 76 C56 72 58 68 62 68" stroke="#4a6741" strokeWidth=".8" fill="none"/>
          <path d="M66 76 C68 72 66 68 62 68" stroke="#4a6741" strokeWidth=".8" fill="none"/>
          <circle cx="112" cy="122" r="1.5" fill="#b8893a" opacity=".5"/>
          <circle cx="126" cy="134" r="1.2" fill="#b8893a" opacity=".4"/>
          <circle cx="100" cy="108" r="1.3" fill="#b8893a" opacity=".4"/>
          <circle cx="142" cy="142" r="3" fill="#b8893a" opacity=".7"/>
        </svg>
      </div>

      {/* Main hero content */}
      <div className="hero-inner">
        <p className="pre-title">You are cordially invited to</p>

        {/* Decorative flower SVG */}
        <svg width="160" height="160" viewBox="0 0 160 160" fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ margin: '0 auto 8px', display: 'block', opacity: 0, animation: 'fadeIn 1.2s ease .3s forwards' }}>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#e8c4b0" opacity=".9" transform="rotate(0 80 80)"/>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#d4896a" opacity=".7" transform="rotate(45 80 80)"/>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#e8c4b0" opacity=".9" transform="rotate(90 80 80)"/>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#d4896a" opacity=".7" transform="rotate(135 80 80)"/>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#e8c4b0" opacity=".9" transform="rotate(180 80 80)"/>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#d4896a" opacity=".7" transform="rotate(225 80 80)"/>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#e8c4b0" opacity=".9" transform="rotate(270 80 80)"/>
          <ellipse cx="80" cy="44" rx="12" ry="28" fill="#d4896a" opacity=".7" transform="rotate(315 80 80)"/>
          <circle cx="80" cy="80" r="18" fill="#b8893a"/>
          <circle cx="80" cy="80" r="12" fill="#f5efe6"/>
          <circle cx="80" cy="80" r="6" fill="#c4614a"/>
          <ellipse cx="80" cy="18" rx="5" ry="11" fill="#7a8c6e" opacity=".7"/>
          <ellipse cx="80" cy="18" rx="5" ry="11" fill="#4a6741" opacity=".5" transform="rotate(90 80 80)"/>
          <ellipse cx="80" cy="18" rx="5" ry="11" fill="#7a8c6e" opacity=".7" transform="rotate(180 80 80)"/>
          <ellipse cx="80" cy="18" rx="5" ry="11" fill="#4a6741" opacity=".5" transform="rotate(270 80 80)"/>
        </svg>

        <h1 className="main-title">Botanical<br /><em>Bloom</em></h1>
        <p className="sub-title">Annual Flower Show &amp; Garden Festival</p>

        <div className="divider">
          <div className="divider-line" />
          <span className="divider-icon">✦</span>
          <div className="divider-line" />
        </div>

        <div className="date-badge">10 – 16 May 2026</div>
        <p className="location-tag">
          Auroville Botanical Garden &nbsp;·&nbsp; <span>Pondicherry, India</span>
        </p>
      </div>

      <div className="scroll-cue">
        <p>Explore</p>
        <div className="scroll-arrow" />
      </div>
    </section>
  );
}

export default Hero;
