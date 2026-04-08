import React, { useEffect, useRef } from 'react';
import { MONTHS, MONTH_THEMES } from '../utils/calendarUtils';
import './MonthHero.css';

const MONTH_SCENES = {
  0:  { desc: 'Snow-covered pines under a twilight sky', icon: '❄️🌲', art: 'winter' },
  1:  { desc: 'Cherry blossoms drifting over a still pond', icon: '🌸🦋', art: 'spring-early' },
  2:  { desc: 'Rolling meadows awakening with wildflowers', icon: '🌿🌼', art: 'spring' },
  3:  { desc: 'Misty forest paths after morning rain', icon: '🌧️🌿', art: 'rain' },
  4:  { desc: 'Golden fields stretching to the horizon', icon: '🌾☀️', art: 'summer-early' },
  5:  { desc: 'Sunlit beaches and azure ocean waves', icon: '🏖️🌊', art: 'summer' },
  6:  { desc: 'Mountain peaks reflected in a crystal lake', icon: '🏔️🦅', art: 'mountain' },
  7:  { desc: 'Sunflower fields at the peak of bloom', icon: '🌻🐝', art: 'sunflower' },
  8:  { desc: 'Maple trees ablaze in gold and crimson', icon: '🍂🍁', art: 'autumn-early' },
  9:  { desc: 'Harvest moon rising over pumpkin patches', icon: '🎃🌕', art: 'autumn' },
  10: { desc: 'Cozy fireside with falling leaves outside', icon: '🔥🍂', art: 'cozy' },
  11: { desc: 'Silent snowfall under festive starlight', icon: '✨❄️', art: 'winter-festive' },
};

function generateArtCanvas(ctx, month, w, h) {
  const theme = MONTH_THEMES[month];
  const scene = MONTH_SCENES[month];

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  const colors = theme.palette;
  bg.addColorStop(0, colors[3] || '#1a1209');
  bg.addColorStop(0.4, colors[2] || '#3d2e1a');
  bg.addColorStop(0.7, colors[1] || '#7a6a52');
  bg.addColorStop(1, colors[0] || '#f5f0e8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Add atmospheric layers based on art type
  drawAtmosphere(ctx, scene.art, w, h, colors, theme.accent);
}

function drawAtmosphere(ctx, art, w, h, colors, accent) {
  ctx.save();

  // Stars / particles for night scenes
  if (['winter','winter-festive','mountain','autumn'].includes(art)) {
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h * 0.6;
      const r = Math.random() * 1.5 + 0.3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.8 + 0.2})`;
      ctx.fill();
    }
  }

  // Horizon glow
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.55, 0, w * 0.5, h * 0.55, w * 0.6);
  glow.addColorStop(0, accent + '55');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Mountains / hills
  if (['mountain','winter','autumn','autumn-early'].includes(art)) {
    drawMountains(ctx, w, h, colors);
  } else if (['summer','summer-early','sunflower','rain'].includes(art)) {
    drawHills(ctx, w, h, colors);
  } else {
    drawRollingHills(ctx, w, h, colors);
  }

  // Foreground elements
  drawForeground(ctx, art, w, h, colors, accent);

  // Vignette
  const vignette = ctx.createRadialGradient(w/2, h/2, h*0.3, w/2, h/2, h*0.9);
  vignette.addColorStop(0, 'transparent');
  vignette.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  ctx.restore();
}

function drawMountains(ctx, w, h, colors) {
  // Far mountains
  ctx.beginPath();
  ctx.moveTo(0, h);
  const peaks = [[w*0.1, h*0.3],[w*0.25,h*0.15],[w*0.4,h*0.28],[w*0.55,h*0.1],[w*0.7,h*0.22],[w*0.85,h*0.18],[w,h*0.3],[w,h]];
  peaks.forEach(([x,y]) => ctx.lineTo(x,y));
  ctx.closePath();
  ctx.fillStyle = colors[2] + 'cc';
  ctx.fill();

  // Near mountains
  ctx.beginPath();
  ctx.moveTo(0, h);
  const near = [[w*0.0,h*0.55],[w*0.2,h*0.4],[w*0.35,h*0.5],[w*0.5,h*0.35],[w*0.65,h*0.48],[w*0.8,h*0.38],[w,h*0.5],[w,h]];
  near.forEach(([x,y]) => ctx.lineTo(x,y));
  ctx.closePath();
  ctx.fillStyle = colors[3] + 'ee';
  ctx.fill();

  // Snow caps
  ctx.beginPath();
  ctx.moveTo(w*0.23,h*0.2); ctx.lineTo(w*0.25,h*0.15); ctx.lineTo(w*0.27,h*0.2);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w*0.53,h*0.15); ctx.lineTo(w*0.55,h*0.1); ctx.lineTo(w*0.57,h*0.15);
  ctx.fill();
}

function drawHills(ctx, w, h, colors) {
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.bezierCurveTo(w*0.2, h*0.5, w*0.4, h*0.6, w*0.6, h*0.5);
  ctx.bezierCurveTo(w*0.8, h*0.4, w*0.9, h*0.55, w, h*0.5);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = colors[1] + 'dd';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.bezierCurveTo(w*0.15, h*0.65, w*0.3, h*0.7, w*0.5, h*0.65);
  ctx.bezierCurveTo(w*0.7, h*0.6, w*0.85, h*0.7, w, h*0.65);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = colors[2] + 'ee';
  ctx.fill();
}

function drawRollingHills(ctx, w, h, colors) {
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.bezierCurveTo(w*0.25, h*0.45, w*0.5, h*0.55, w*0.75, h*0.45);
  ctx.bezierCurveTo(w*0.9, h*0.38, w, h*0.5, w, h*0.5);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = colors[2] + 'cc';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.bezierCurveTo(w*0.2, h*0.65, w*0.45, h*0.72, w*0.65, h*0.65);
  ctx.bezierCurveTo(w*0.8, h*0.6, w*0.9, h*0.68, w, h*0.65);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = colors[3] + 'dd';
  ctx.fill();
}

function drawForeground(ctx, art, w, h, colors, accent) {
  // Trees
  if (['winter','winter-festive','autumn','autumn-early','cozy'].includes(art)) {
    drawTrees(ctx, w, h, art);
  }
  // Sun / Moon
  if (['summer','summer-early','sunflower'].includes(art)) {
    const sun = ctx.createRadialGradient(w*0.8, h*0.2, 0, w*0.8, h*0.2, h*0.15);
    sun.addColorStop(0, 'rgba(255,240,100,1)');
    sun.addColorStop(0.5, 'rgba(255,200,50,0.8)');
    sun.addColorStop(1, 'transparent');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
  }
  if (['winter','mountain','autumn'].includes(art)) {
    const moon = ctx.createRadialGradient(w*0.75, h*0.18, 0, w*0.75, h*0.18, h*0.1);
    moon.addColorStop(0, 'rgba(255,255,240,0.95)');
    moon.addColorStop(0.6, 'rgba(220,220,180,0.4)');
    moon.addColorStop(1, 'transparent');
    ctx.fillStyle = moon;
    ctx.fillRect(0, 0, w, h);
  }
  // Snow particles
  if (['winter','winter-festive'].includes(art)) {
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      ctx.arc(Math.random()*w, Math.random()*h, Math.random()*2+0.5, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,255,255,${Math.random()*0.7+0.2})`;
      ctx.fill();
    }
  }
  // Flowers
  if (['spring','spring-early','rain'].includes(art)) {
    for (let i = 0; i < 20; i++) {
      const x = Math.random()*w, y = h*0.65+Math.random()*h*0.3;
      ctx.beginPath();
      ctx.arc(x, y, Math.random()*4+2, 0, Math.PI*2);
      ctx.fillStyle = ['#ffaabb','#ffddaa','#ffffff','#ffccdd'][Math.floor(Math.random()*4)];
      ctx.fill();
    }
  }
}

function drawTrees(ctx, w, h, art) {
  const treeColor = art.includes('autumn')
    ? ['#b84a2e','#c8922a','#d4623f']
    : ['#1a3a10','#2d5016','#4a7a28'];
  const positions = [0.05, 0.12, 0.88, 0.95];
  positions.forEach((pos, i) => {
    const x = w * pos;
    const base = h * 0.9;
    const height = h * (0.25 + (i % 2) * 0.1);
    // Trunk
    ctx.fillStyle = '#4a2e10';
    ctx.fillRect(x - 4, base - height * 0.3, 8, height * 0.35);
    // Foliage layers
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      const layerH = base - height * (0.2 + j * 0.28);
      ctx.moveTo(x, layerH - height * 0.25);
      ctx.lineTo(x - (40 - j*8), layerH);
      ctx.lineTo(x + (40 - j*8), layerH);
      ctx.closePath();
      ctx.fillStyle = treeColor[j % treeColor.length] + 'dd';
      ctx.fill();
    }
  });
}

export default function MonthHero({ month, year }) {
  const canvasRef = useRef(null);
  const theme = MONTH_THEMES[month];
  const scene = MONTH_SCENES[month];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { width: w, height: h } = canvas;
    // Use a seeded random for consistent rendering
    const origRandom = Math.random;
    let seed = month * 137 + year * 31;
    Math.random = () => { seed = (seed * 1664525 + 1013904223) & 0xffffffff; return (seed >>> 0) / 0xffffffff; };
    generateArtCanvas(ctx, month, w, h);
    Math.random = origRandom;
  }, [month, year]);

  return (
    <div className="month-hero" style={{ '--accent': theme.accent }}>
      <canvas ref={canvasRef} width={800} height={300} className="hero-canvas" />
      <div className="hero-overlay">
        <div className="hero-mood">{theme.mood}</div>
        <div className="hero-month-name">{MONTHS[month]}</div>
        <div className="hero-year">{year}</div>
        <div className="hero-scene">{scene.icon} {scene.desc}</div>
      </div>
      <div className="binding-holes">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="hole" />
        ))}
      </div>
    </div>
  );
}
