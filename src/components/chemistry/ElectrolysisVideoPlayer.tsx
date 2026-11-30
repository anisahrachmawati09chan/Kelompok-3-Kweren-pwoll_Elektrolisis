import React, { useEffect, useRef, useState, useCallback } from 'react';
import './ElectrolysisVideoPlayer.css';

interface CaptionItem {
  start: number;
  end: number;
  text: string;
}

const TOTAL = 60;
const CAPTIONS: CaptionItem[] = [
  { start: 0, end: 7, text: 'Sel elektrolisis: energi listrik diubah menjadi energi kimia.' },
  { start: 7, end: 14, text: 'Baterai memompa elektron dari kutub negatif menuju katode.' },
  { start: 14, end: 21, text: 'Ion Cu²⁺ (biru) bergerak menuju katode dan menangkap elektron.' },
  { start: 21, end: 28, text: 'Di katode terjadi reduksi: Cu²⁺ + 2e⁻ → Cu (mengendap).' },
  { start: 28, end: 35, text: 'Anion SO₄²⁻ (kuning) menuju anode, tetapi air lebih mudah teroksidasi.' },
  { start: 35, end: 42, text: 'Di anode: 2H₂O → O₂↑ + 4H⁺ + 4e⁻ (gelembung oksigen).' },
  { start: 42, end: 49, text: 'Elektron mengalir dari anode kembali ke baterai — rangkaian tertutup.' },
  { start: 49, end: 60, text: 'Hasil: endapan tembaga di katode, gas O₂ di anode.' },
];

function getCaption(sec: number): string {
  const cyc = sec % TOTAL;
  for (const c of CAPTIONS) {
    if (cyc >= c.start && cyc < c.end) return c.text;
  }
  return '';
}

function fmtTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const SPEED_OPTIONS = [1, 1.5, 2, 0.5];

export const ElectrolysisVideoPlayer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [currentCaption, setCurrentCaption] = useState<string>('');
  const [timeText, setTimeText] = useState<string>('0:00 / 1:00');
  const [progressPct, setProgressPct] = useState<number>(0);

  // Refs for animation loop state to avoid closures issues
  const animState = useRef({
    running: true,
    speed: 1,
    elapsed: 0,
    lastNow: 0,
    t: 0,
    deposit: 0,
    ions: [] as Array<{
      type: 'cat' | 'an';
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
    }>,
    bubbles: [] as Array<{
      x: number;
      y: number;
      r: number;
      vy: number;
      ph: number;
    }>,
    sparks: [] as Array<{ x: number; y: number; life: number }>,
    splashes: [] as Array<{ x: number; y: number; r: number; life: number }>,
    eA: [] as Array<{ d: number }>,
    eC: [] as Array<{ d: number }>,
  });

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      animState.current.running = next;
      animState.current.lastNow = performance.now();
      return next;
    });
  }, []);

  const handleSpeedChange = useCallback(() => {
    setSpeed((prev) => {
      const idx = SPEED_OPTIONS.indexOf(prev);
      const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
      animState.current.speed = next;
      return next;
    });
  }, []);

  const handleTimelineClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const pct = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const base = Math.floor(animState.current.elapsed / TOTAL) * TOTAL;
    animState.current.elapsed = base + pct * TOTAL;
    const cyc = animState.current.elapsed % TOTAL;
    setProgressPct((cyc / TOTAL) * 100);
    setTimeText(`${fmtTime(cyc)} / ${fmtTime(TOTAL)}`);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 960;
    const H = 920;

    function fit() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    fit();
    window.addEventListener('resize', fit);

    /* ================= GEOMETRI ================= */
    const BX = 250, BY = 220, BW = 460, BH = 350;
    const LIQ_TOP = 305, LIQ_BOT = 555;
    const AX = 380, KX = 580;
    const EW = 28, ETOP = 210, EBOT = 510;
    const BAT = { x: 425, y: 45, w: 110, h: 46 };
    const BAT_Y = BAT.y + BAT.h / 2;
    const pathA = [[AX, ETOP], [AX, BAT_Y], [BAT.x, BAT_Y]];
    const pathC = [[BAT.x + BAT.w, BAT_Y], [KX, BAT_Y], [KX, ETOP]];
    const LEN = 180;

    // Reset electron arrays
    animState.current.eA = [];
    animState.current.eC = [];
    for (let d = 0; d < LEN; d += 26) animState.current.eA.push({ d });
    for (let d = 0; d < LEN; d += 26) animState.current.eC.push({ d });

    function rr(x: number, y: number, w: number, h: number, r: number) {
      if (!ctx) return;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function ptOnPath(pts: number[][], d: number): [number, number] {
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
        const seg = Math.hypot(x2 - x1, y2 - y1);
        if (d <= seg) {
          const k = d / seg;
          return [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
        }
        d -= seg;
      }
      return [pts[pts.length - 1][0], pts[pts.length - 1][1]];
    }

    function makeIon(type: 'cat' | 'an') {
      let x: number, y: number;
      do {
        x = rand(285, 665);
        y = rand(335, 525);
      } while (Math.abs(x - AX) < 34 || Math.abs(x - KX) < 34);
      return {
        type,
        x,
        y,
        vx: type === 'cat' ? rand(0.3, 0.7) : -rand(0.3, 0.7),
        vy: rand(-0.3, 0.3),
        r: type === 'cat' ? 13 : 14,
        alpha: 1,
      };
    }

    animState.current.ions = [];
    for (let i = 0; i < 8; i++) animState.current.ions.push(makeIon('cat'));
    for (let i = 0; i < 6; i++) animState.current.ions.push(makeIon('an'));

    function avoidElectrodes(ion: { x: number; y: number; vx: number; r: number }) {
      for (const ex of [AX, KX]) {
        const half = EW / 2 + ion.r + 2;
        if (Math.abs(ion.x - ex) < half) {
          if (ion.x < ex) {
            ion.x = ex - half;
            ion.vx = -Math.abs(ion.vx) * 0.35;
          } else {
            ion.x = ex + half;
            ion.vx = Math.abs(ion.vx) * 0.35;
          }
        }
      }
    }

    function updateIons(spd: number) {
      for (const ion of animState.current.ions) {
        if (ion.alpha < 1) ion.alpha = Math.min(1, ion.alpha + 0.05);
        if (ion.type === 'cat') {
          if (ion.x >= KX - 32) {
            animState.current.deposit = Math.min(1, animState.current.deposit + 0.018);
            animState.current.sparks.push({ x: KX - EW / 2 - 8, y: ion.y, life: 1 });
            ion.x = rand(285, 470);
            ion.y = rand(335, 520);
            ion.vx = 0.25;
            ion.vy = 0;
            ion.alpha = 0;
            continue;
          }
          ion.vx += 0.014 * spd;
        } else {
          const boundary = AX + EW / 2 + 26;
          if (ion.x < boundary) ion.vx += 0.06 * spd;
          else ion.vx -= 0.011 * spd;
          if (Math.random() < 0.006) ion.vx += 0.5;
        }
        ion.vy += (Math.random() - 0.5) * 0.28;
        ion.vx *= 0.965;
        ion.vy *= 0.93;
        ion.vx = clamp(ion.vx, -1.7, 1.7);
        ion.vy = clamp(ion.vy, -1.2, 1.2);
        ion.x += ion.vx * spd;
        ion.y += ion.vy * spd;
        avoidElectrodes(ion);
        if (ion.x < 275) { ion.x = 275; ion.vx = Math.abs(ion.vx); }
        if (ion.x > 690) { ion.x = 690; ion.vx = -Math.abs(ion.vx); }
        if (ion.y < LIQ_TOP + 20) { ion.y = LIQ_TOP + 20; ion.vy = Math.abs(ion.vy); }
        if (ion.y > LIQ_BOT - 20) { ion.y = LIQ_BOT - 20; ion.vy = -Math.abs(ion.vy); }
      }
    }

    function spawnBubble() {
      const side = Math.random() < 0.5 ? -1 : 1;
      animState.current.bubbles.push({
        x: AX + side * (EW / 2 + rand(2, 12)),
        y: rand(350, 500),
        r: rand(2.5, 5.5),
        vy: -rand(0.5, 1.2),
        ph: rand(0, 6.28),
      });
    }

    function updateBubbles(spd: number) {
      if (Math.random() < 0.35 * spd) spawnBubble();
      for (let i = animState.current.bubbles.length - 1; i >= 0; i--) {
        const b = animState.current.bubbles[i];
        b.y += b.vy * spd;
        b.ph += 0.12;
        b.x += Math.sin(b.ph) * 0.35;
        if (b.y < LIQ_TOP + 6) {
          animState.current.splashes.push({ x: b.x, y: LIQ_TOP + 4, r: b.r, life: 1 });
          animState.current.bubbles.splice(i, 1);
        }
      }
    }

    function updateElectrons(spd: number) {
      for (const e of animState.current.eA) {
        e.d += 1.1 * spd;
        if (e.d > LEN) e.d -= LEN;
      }
      for (const e of animState.current.eC) {
        e.d += 1.1 * spd;
        if (e.d > LEN) e.d -= LEN;
      }
    }

    function updateSparks() {
      for (let i = animState.current.sparks.length - 1; i >= 0; i--) {
        animState.current.sparks[i].life -= 0.045;
        if (animState.current.sparks[i].life <= 0) animState.current.sparks.splice(i, 1);
      }
      for (let i = animState.current.splashes.length - 1; i >= 0; i--) {
        animState.current.splashes[i].life -= 0.05;
        if (animState.current.splashes[i].life <= 0) animState.current.splashes.splice(i, 1);
      }
    }

    /* ================= DRAW FUNCTIONS ================= */
    function drawBackground() {
      if (!ctx) return;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#dff1ff');
      g.addColorStop(0.35, '#f4eefe');
      g.addColorStop(0.65, '#fff4e0');
      g.addColorStop(1, '#fff9ef');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.globalAlpha = 0.22;
      const ray = ctx.createRadialGradient(480, -80, 50, 480, 120, 700);
      ray.addColorStop(0, 'rgba(255,255,255,.95)');
      ray.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = ray;
      ctx.fillRect(0, 0, W, 700);
      ctx.restore();

      ctx.fillStyle = 'rgba(255,255,255,.5)';
      for (const [cx, cy, r] of [[130, 90, 50], [830, 110, 45], [480, 55, 40]]) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.9, cy + 8, r * 0.8, 0, Math.PI * 2);
        ctx.arc(cx - r * 0.9, cy + 8, r * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawGlassShadow() {
      if (!ctx) return;
      ctx.save();
      ctx.globalAlpha = 0.15;
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.ellipse(480, BY + BH + 8, BW / 2 + 20, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawLiquid() {
      if (!ctx) return;
      const x0 = BX + 7, x1 = BX + BW - 7, y0 = LIQ_TOP, y1 = LIQ_BOT, r = 22;
      const g = ctx.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, 'rgba(130,220,255,.72)');
      g.addColorStop(0.5, 'rgba(80,185,255,.8)');
      g.addColorStop(1, 'rgba(50,150,235,.88)');

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0, y1 - r);
      ctx.quadraticCurveTo(x0, y1, x0 + r, y1);
      ctx.lineTo(x1 - r, y1);
      ctx.quadraticCurveTo(x1, y1, x1, y1 - r);
      ctx.lineTo(x1, y0);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,.95)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
      ctx.stroke();

      ctx.save();
      ctx.globalAlpha = 0.25;
      const sheen = ctx.createRadialGradient(480, LIQ_TOP + 30, 20, 480, LIQ_TOP + 30, 300);
      sheen.addColorStop(0, 'rgba(255,255,255,1)');
      sheen.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(x0, LIQ_TOP, x1 - x0, 200);
      ctx.restore();
    }

    function drawGlass() {
      if (!ctx) return;
      ctx.strokeStyle = 'rgba(110,170,230,.8)';
      ctx.lineWidth = 8;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(BX, BY);
      ctx.lineTo(BX, BY + BH - 24);
      ctx.quadraticCurveTo(BX, BY + BH, BX + 24, BY + BH);
      ctx.lineTo(BX + BW - 24, BY + BH);
      ctx.quadraticCurveTo(BX + BW, BY + BH, BX + BW, BY + BH - 24);
      ctx.lineTo(BX + BW, BY);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,.95)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(BX + 14, BY + 20);
      ctx.lineTo(BX + 14, BY + BH - 60);
      ctx.stroke();
    }

    function drawElectrodes() {
      if (!ctx) return;
      const dep = animState.current.deposit;
      if (dep > 0.01) {
        const th = 2 + dep * 8;
        const g = ctx.createLinearGradient(KX - EW / 2 - th, 0, KX + EW / 2 + th, 0);
        g.addColorStop(0, '#c9763a');
        g.addColorStop(0.35, '#ffb877');
        g.addColorStop(0.5, '#ffd0a0');
        g.addColorStop(0.65, '#ffb877');
        g.addColorStop(1, '#c9763a');
        rr(KX - EW / 2 - th, LIQ_TOP + 2, EW + th * 2, EBOT - LIQ_TOP - 8, 8);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,235,200,.9)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      for (const x of [AX, KX]) {
        const g = ctx.createLinearGradient(x - EW / 2, 0, x + EW / 2, 0);
        g.addColorStop(0, '#5c6b82');
        g.addColorStop(0.42, '#a9b8cc');
        g.addColorStop(0.62, '#8c9cb2');
        g.addColorStop(1, '#5f6f88');
        rr(x - EW / 2, ETOP, EW, EBOT - ETOP, 7);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.85)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    function drawIons() {
      if (!ctx) return;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const ion of animState.current.ions) {
        const isCat = ion.type === 'cat';
        const r = ion.r;
        ctx.save();
        ctx.globalAlpha = ion.alpha;
        ctx.shadowColor = isCat ? 'rgba(60,150,240,.6)' : 'rgba(245,170,30,.6)';
        ctx.shadowBlur = 14;
        const g = ctx.createRadialGradient(ion.x - r * 0.35, ion.y - r * 0.35, 1, ion.x, ion.y, r);
        if (isCat) {
          g.addColorStop(0, '#dff2ff');
          g.addColorStop(0.5, '#6cc0ff');
          g.addColorStop(1, '#2a86e0');
        } else {
          g.addColorStop(0, '#fff6cf');
          g.addColorStop(0.5, '#ffcf5c');
          g.addColorStop(1, '#e79a00');
        }
        ctx.beginPath();
        ctx.arc(ion.x, ion.y, r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = isCat ? '#0b3a63' : '#5a3600';
        ctx.font = `bold ${isCat ? 9.5 : 8.5}px system-ui, sans-serif`;
        ctx.fillText(isCat ? 'Cu²⁺' : 'SO₄²⁻', ion.x, ion.y + 0.5);
      }
    }

    function drawBubbles() {
      if (!ctx) return;
      for (const b of animState.current.bubbles) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,.75)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(120,210,255,.95)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.32, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
      }
    }

    function drawSparks() {
      if (!ctx) return;
      for (const s of animState.current.sparks) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 16 * (1 - s.life) + 3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,140,60,${s.life * 0.85})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
      for (const s of animState.current.splashes) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r + 20 * (1 - s.life), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(160,230,255,${s.life * 0.9})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    function strokePolyline(pts: number[][], color: string, w: number) {
      if (!ctx) return;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    function drawArrow(x: number, y: number, dir: 'up' | 'down', color: string) {
      if (!ctx) return;
      ctx.beginPath();
      if (dir === 'up') {
        ctx.moveTo(x, y - 9);
        ctx.lineTo(x - 7, y + 5);
        ctx.lineTo(x + 7, y + 5);
      } else {
        ctx.moveTo(x, y + 9);
        ctx.lineTo(x - 7, y - 5);
        ctx.lineTo(x + 7, y - 5);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    function drawWires() {
      if (!ctx) return;
      strokePolyline(pathA, '#c4d4e8', 10);
      strokePolyline(pathC, '#c4d4e8', 10);
      strokePolyline(pathA, '#8ba5c4', 5);
      strokePolyline(pathC, '#8ba5c4', 5);
      drawArrow(AX, 165, 'up', '#2a86e0');
      drawArrow(KX, 165, 'down', '#2a86e0');
      ctx.fillStyle = '#2a86e0';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('e⁻', AX - 18, 143);
      ctx.fillText('e⁻', KX + 18, 143);
    }

    function drawBattery() {
      if (!ctx) return;
      const pulse = 0.5 + 0.5 * Math.sin(animState.current.t * 0.06);
      ctx.save();
      ctx.shadowColor = `rgba(90,200,255,${0.35 + 0.35 * pulse})`;
      ctx.shadowBlur = 22;
      const g = ctx.createLinearGradient(0, BAT.y, 0, BAT.y + BAT.h);
      g.addColorStop(0, '#fff');
      g.addColorStop(1, '#e6f0ff');
      rr(BAT.x, BAT.y, BAT.w, BAT.h, 9);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(90,150,220,.75)';
      ctx.lineWidth = 2.2;
      rr(BAT.x, BAT.y, BAT.w, BAT.h, 9);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 24px system-ui, sans-serif';
      ctx.fillStyle = '#e8524e';
      ctx.fillText('+', BAT.x + 22, BAT_Y + 1);
      ctx.fillStyle = '#2a86e0';
      ctx.fillText('−', BAT.x + BAT.w - 22, BAT_Y + 1);

      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.fillStyle = '#4b6a94';
      ctx.fillText('BATERAI', BAT.x + BAT.w / 2, BAT.y + BAT.h + 18);
    }

    function drawElectrons() {
      if (!ctx) return;
      ctx.shadowColor = 'rgba(255,150,60,.95)';
      ctx.shadowBlur = 12;
      for (const e of animState.current.eA) {
        const [x, y] = ptOnPath(pathA, e.d);
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffb547';
        ctx.fill();
      }
      for (const e of animState.current.eC) {
        const [x, y] = ptOnPath(pathC, e.d);
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffb547';
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    function drawLabels() {
      if (!ctx) return;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillStyle = '#e8524e';
      ctx.fillText('ANODE (+)', AX - 76, 168);
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillStyle = '#6a7d99';
      ctx.fillText('oksidasi', AX - 76, 186);

      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillStyle = '#2a86e0';
      ctx.fillText('KATODE (−)', KX + 82, 168);
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillStyle = '#6a7d99';
      ctx.fillText('reduksi', KX + 82, 186);

      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.fillStyle = '#c96b1a';
      ctx.fillText('O₂ ↑', AX - 44, 335);
      ctx.fillStyle = '#b5581a';
      ctx.fillText('Cu ↓', KX + 50, 340);

      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fillText('Larutan CuSO₄', (AX + KX) / 2, 545);
    }

    /* ================= KETERANGAN PROSES (BAGIAN BAWAH) ================= */
    const STRIP_Y = 645;
    function drawInfoSection() {
      if (!ctx) return;
      ctx.strokeStyle = 'rgba(120,170,230,.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(30, STRIP_Y - 8);
      ctx.lineTo(930, STRIP_Y - 8);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#5a7091';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText('KETERANGAN PROSES', 32, STRIP_Y + 8);

      const cards = [
        {
          x: 30,
          w: 290,
          color: '#2a86e0',
          bg: 'rgba(232,245,255,.95)',
          border: '#7cc0ff',
          icon: '⬇',
          title: 'KATODE (−)',
          sub: 'Reduksi — ion menangkap elektron',
          eq: 'Cu²⁺ + 2e⁻ → Cu',
        },
        {
          x: 335,
          w: 290,
          color: '#e8524e',
          bg: 'rgba(255,236,236,.95)',
          border: '#ffb3b3',
          icon: '⬆',
          title: 'ANODE (+)',
          sub: 'Oksidasi — air terurai jadi gas',
          eq: '2H₂O → O₂ + 4H⁺ + 4e⁻',
        },
        {
          x: 640,
          w: 290,
          color: '#8b5cf6',
          bg: 'rgba(245,239,255,.95)',
          border: '#c4b0ff',
          icon: '⚡',
          title: 'PRINSIP KERJA',
          sub: 'Listrik → reaksi kimia',
          eq: 'Redoks dipaksa arus listrik',
        },
      ];

      const cardY = STRIP_Y + 22;
      const cardH = 118;

      for (const c of cards) {
        ctx.save();
        ctx.shadowColor = 'rgba(80,140,220,.22)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 5;
        rr(c.x, cardY, c.w, cardH, 14);
        ctx.fillStyle = c.bg;
        ctx.fill();
        ctx.restore();

        rr(c.x, cardY, c.w, cardH, 14);
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(c.x + 34, cardY + 32, 18, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 17px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.icon, c.x + 34, cardY + 33);

        ctx.textAlign = 'left';
        ctx.fillStyle = c.color;
        ctx.font = 'bold 15px system-ui, sans-serif';
        ctx.fillText(c.title, c.x + 62, cardY + 26);

        ctx.fillStyle = '#5a7091';
        ctx.font = '11.5px system-ui, sans-serif';
        ctx.fillText(c.sub, c.x + 62, cardY + 44);

        const eqY = cardY + 66;
        rr(c.x + 14, eqY, c.w - 28, 38, 8);
        ctx.fillStyle = 'rgba(255,255,255,.9)';
        ctx.fill();
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.fillStyle = c.color;
        ctx.font = 'bold 12.5px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(c.eq, c.x + c.w / 2, eqY + 20);
      }
    }

    /* ================= MAIN RENDER ================= */
    function render() {
      drawBackground();
      drawGlassShadow();
      drawLiquid();
      drawElectrodes();
      drawIons();
      drawBubbles();
      drawSparks();
      drawGlass();
      drawWires();
      drawElectrons();
      drawBattery();
      drawLabels();
      drawInfoSection();
    }

    let lastUiSync = 0;

    animState.current.lastNow = performance.now();
    let rafId = 0;

    function loop(now: number) {
      const dt = Math.min(0.05, (now - animState.current.lastNow) / 1000);
      animState.current.lastNow = now;

      if (animState.current.running) {
        animState.current.elapsed += dt * animState.current.speed;
      }

      animState.current.t++;
      updateIons(animState.current.speed);
      updateBubbles(animState.current.speed);
      updateElectrons(animState.current.speed);
      updateSparks();
      render();

      // Sinkronisasi UI setiap ~100ms agar performa optimal
      if (now - lastUiSync > 100) {
        lastUiSync = now;
        const cyc = animState.current.elapsed % TOTAL;
        const pct = (cyc / TOTAL) * 100;
        setProgressPct(pct);
        setTimeText(`${fmtTime(cyc)} / ${fmtTime(TOTAL)}`);
        setCurrentCaption(getCaption(animState.current.elapsed));
      }

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <div className="electrolysis-player-card">
      <div className="player-viewport">
        <canvas ref={canvasRef} className="player-canvas" />

        {/* Bar Bagian Atas */}
        <div className="player-bar-top">
          <span className="player-title">Prinsip Kerja Sel Elektrolisis</span>
          <span className="player-badge">EDUKASI INTERAKTIF</span>
        </div>

        {/* Tombol Play Besar di Tengah Saat Pause */}
        <button
          type="button"
          className={`player-big-play ${isPlaying ? 'hidden' : ''}`}
          onClick={handleTogglePlay}
          aria-label="Putar Video"
        >
          &#9654;
        </button>

        {/* Teks Subtitle / Penjelasan Animasi */}
        {currentCaption && (
          <div className="player-caption">
            {currentCaption}
          </div>
        )}

        {/* Kontrol Bar Pemutar Video */}
        <div className="player-controls">
          <button
            type="button"
            className="player-ctrl-btn"
            onClick={handleTogglePlay}
            title={isPlaying ? 'Jeda' : 'Putar'}
            aria-label={isPlaying ? 'Jeda Video' : 'Putar Video'}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>

          <div
            className="player-timeline"
            ref={timelineRef}
            onClick={handleTimelineClick}
            role="progressbar"
            aria-valuenow={Math.round(progressPct)}
            aria-valuemin={0}
            aria-valuemax={100}
            title="Klik untuk memajukan/memundurkan durasi"
          >
            <div className="player-fill" style={{ width: `${progressPct}%` }} />
            <div className="player-knob" style={{ left: `${progressPct}%` }} />
          </div>

          <span className="player-time">{timeText}</span>

          <button
            type="button"
            className="player-ctrl-btn player-speed"
            onClick={handleSpeedChange}
            title="Ubah Kecepatan Animasi"
            aria-label={`Kecepatan ${speed}x`}
          >
            {speed}&times;
          </button>
        </div>
      </div>
    </div>
  );
};
