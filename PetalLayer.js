// PetalLayer.js — Generates falling petal confetti in the background
import React, { useEffect, useRef } from 'react';

const COLORS = ['#e8c4b0', '#d4896a', '#c4614a', '#b8893a', '#7a8c6e', '#f5c8b0'];

function PetalLayer() {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    // Create 22 petals with randomised sizes, positions and timing
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      p.className = 'petal';

      const size = 8 + Math.random() * 14;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const br1 = 50 + Math.random() * 30;
      const br2 = 30 + Math.random() * 30;
      const br3 = 50 + Math.random() * 30;
      const br4 = 20 + Math.random() * 40;

      p.style.cssText = `
        width: ${size}px;
        height: ${size * (1.4 + Math.random() * 0.6)}px;
        left: ${Math.random() * 100}%;
        background: ${color};
        animation-duration: ${8 + Math.random() * 12}s;
        animation-delay: ${Math.random() * 15}s;
        border-radius: ${br1}% ${br2}% ${br3}% ${br4}%;
      `;

      layer.appendChild(p);
    }

    // Cleanup on unmount
    return () => { layer.innerHTML = ''; };
  }, []);

  return <div className="petal-layer" ref={layerRef} />;
}

export default PetalLayer;
