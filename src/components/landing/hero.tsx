"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/lib/event-config";

const FRAMES: string[][] = [
  [
    "      .-''''-.      ",
    "     /       \\     ",
    "    |  .---.  |    ",
    "    |  |   |  |    ",
    "    |  '---'  |    ",
    "    |         |    ",
    "     \\  ___  /     ",
    "      '-.-.-'      ",
    "        XXX        ",
    "       XXXXX       ",
    "        XXX        ",
    "                   ",
    "    >> SKULL <<    ",
  ],
  [
    "      .-''-.       ",
    "     /      \\      ",
    "    |  ^  ^  |     ",
    "    |   __   |     ",
    "    |  (__)  |     ",
    "     \\      /      ",
    "      '.__.'       ",
    "       ####        ",
    "      ######       ",
    "     ########      ",
    "      ######       ",
    "       ####        ",
    "    >> CROWN <<    ",
  ],
  [
    "   .------------.  ",
    "  /  $$$$$$$$$$  \\ ",
    "  |  $$$$$$$$$$  | ",
    "  |  $$$$$$$$$$  | ",
    "  |  $$$$$$$$$$  | ",
    "  |  $$$$$$$$$$  | ",
    "  |  $$$$$$$$$$  | ",
    "  |  $$$$$$$$$$  | ",
    "  |  $$$$$$$$$$  | ",
    "   \\____________/  ",
    "        $$$$       ",
    "        $$$$       ",
    "    >> CASH <<     ",
  ],
  [
    "     .-''''''-.    ",
    "   .'          '.  ",
    "  /   .------.   \\ ",
    " |  .'        '.  |",
    " | |  .------.  | |",
    " |  \\ '------' /  |",
    "  \\  '.____.'  /   ",
    "   '.        .'    ",
    "     '-....-'      ",
    "       .OOO.       ",
    "      .OOOOO.      ",
    "       .OOO.       ",
    "  >> BLACKHOLE <<  ",
  ],
  [
    "     .-''''-.      ",
    "    /        \\     ",
    "   |  .-''-.  |    ",
    "   | /  __  \\ |    ",
    "   |(  (__)  )|    ",
    "   | \\      / |    ",
    "   |  '-..-'  |    ",
    "    \\        /     ",
    "     '-.__.-'      ",
    "       |  |        ",
    "      /    \\       ",
    "     /      \\      ",
    "    >>  EYE <<     ",
  ],
  [
    "    ____ ___ _   _ ",
    "   / ___|_ _| \\ | |",
    "  | |   | ||  \\| |",
    "  | |___| || |\\  |",
    "   \\____|___|_| \\_|",
    "                   ",
    "   _____ _____     ",
    "  |_   _|  ___|    ",
    "    | | | |_       ",
    "    | | |  _|      ",
    "    |_| |_|        ",
    "                   ",
    "  >> CIPHER <<     ",
  ],
];

const COMMANDS = [
  "Initializing CipherCTF...",
  "Loading challenges...",
  "Connecting to server...",
  "Scanning ports...",
  "Decrypting packets...",
  "Capturing Flags...",
  "Access Granted.",
];

const ROWS = FRAMES[0].length;
const COLS = Math.max(...FRAMES[0].map((l) => l.length));
const TYPING_SPEED = 30;
const DISPLAY_MS = 3200;
const SUCK_DURATION = 600;

type AnimState = "typing" | "displaying" | "sucking";

function BinaryRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const cols = Math.floor(canvas.width / 24);
    const drops: number[] = Array.from({ length: cols }, () => Math.floor(Math.random() * -100));

    const draw = () => {
      ctx.fillStyle = "rgba(2, 6, 23, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(59, 130, 246, 0.15)";
      ctx.font = "14px monospace";
      for (let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.5 ? "1" : "0";
        ctx.fillText(text, i * 24, drops[i] * 24);
        if (drops[i] * 24 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 60);
    return () => { clearInterval(interval); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true" />;
}

function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; vx: number; vy: number }[] = [];
    for (let i = 0; i < 40; i++) {
      particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 });
    }

    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(59, 130, 246, 0.3)";
        ctx.fill();
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true" />;
}

function GridOverlay() {
  return (
    <div
      className="absolute inset-0 z-[1] pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
      aria-hidden="true"
    />
  );
}

function CircuitLines() {
  return (
    <svg
      className="absolute inset-0 z-[1] pointer-events-none w-full h-full opacity-[0.04]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="circuit" width="200" height="200" patternUnits="userSpaceOnUse">
          <path d="M 0 100 L 50 100 L 50 50 L 100 50" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
          <circle cx="100" cy="50" r="1.5" fill="#3b82f6" />
          <path d="M 100 150 L 150 150 L 150 100 L 200 100" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
          <circle cx="150" cy="150" r="1.5" fill="#3b82f6" />
          <path d="M 0 0 L 0 30 L 30 30" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
          <circle cx="30" cy="30" r="1" fill="#3b82f6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  );
}

function ASCIITerminal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    frameIdx: 0,
    cmdIdx: 0,
    state: "typing" as AnimState,
    revealIdx: 0,
    totalChars: 0,
    timer: 0,
    startTime: 0,
    suckerProgress: 0,
    charPositions: [] as { x: number; y: number; char: string; targetX: number; targetY: number; alpha: number }[],
    cx: 0,
    cy: 0,
    cmdChars: 0,
    cmdText: "",
    cmdRevealIdx: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 340, h = 260;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const maxW = Math.min(380, window.innerWidth * 0.42);
      const maxH = Math.min(300, window.innerHeight * 0.55);
      w = Math.max(280, maxW);
      h = Math.max(220, maxH);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stateRef.current.cx = w / 2;
      stateRef.current.cy = h / 2;
    };
    resize();
    window.addEventListener("resize", resize);

    const s = stateRef.current;
    s.cx = w / 2;
    s.cy = h / 2;

    const fontFamily = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace";

    const buildPositions = (frameIdx: number) => {
      const frame = FRAMES[frameIdx % FRAMES.length];
      const positions: { x: number; y: number; char: string; targetX: number; targetY: number; alpha: number }[] = [];
      const paddingX = 24;
      const paddingY = 16;
      const availableW = w - paddingX * 2;
      const availableH = h - paddingY - 26;
      const cellW = availableW / COLS;
      const cellH = availableH / ROWS;
      const fontSize = Math.min(cellH * 0.85, 13);
      ctx.font = `${fontSize}px ${fontFamily}`;

      for (let r = 0; r < frame.length; r++) {
        const line = frame[r];
        for (let c = 0; c < line.length; c++) {
          const ch = line[c];
          if (ch !== " ") {
            positions.push({
              x: paddingX + c * cellW + cellW / 2,
              y: paddingY + r * cellH + cellH / 2,
              char: ch,
              targetX: paddingX + c * cellW + cellW / 2,
              targetY: paddingY + r * cellH + cellH / 2,
              alpha: 1,
            });
          }
        }
      }
      return positions;
    };

    s.totalChars = buildPositions(0).length;
    s.charPositions = buildPositions(0);
    s.startTime = performance.now();

    let raf: number;
    let lastTime = 0;

    const draw = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;
      const st = stateRef.current;

      ctx.clearRect(0, 0, w, h);

      const paddingX = 24;
      const paddingY = 16;
      const availableW = w - paddingX * 2;
      const availableH = h - paddingY - 26;
      const cellW = availableW / COLS;
      const cellH = availableH / ROWS;
      const fontSize = Math.min(cellH * 0.85, 13);
      ctx.font = `${fontSize}px ${fontFamily}`;

      ctx.fillStyle = "#020617";
      ctx.beginPath();
      ctx.roundRect(0, 0, w, h, 12);
      ctx.fill();

      ctx.strokeStyle = "rgba(59, 130, 246, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(0.75, 0.75, w - 1.5, h - 1.5, 12);
      ctx.stroke();

      ctx.shadowColor = "rgba(59, 130, 246, 0.08)";
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(16, 14, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(30, 14, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#22c55e";
      ctx.beginPath();
      ctx.arc(44, 14, 4, 0, Math.PI * 2);
      ctx.fill();

      const frame = FRAMES[st.frameIdx % FRAMES.length];
      const positions = st.charPositions;
      const totalChars = positions.length;

      switch (st.state) {
        case "typing": {
          st.timer += dt;
          if (st.timer > TYPING_SPEED) {
            st.timer = 0;
            st.revealIdx++;
            if (st.revealIdx >= totalChars) {
              st.state = "displaying";
              st.startTime = time;
              st.cmdText = COMMANDS[st.cmdIdx % COMMANDS.length];
              st.cmdChars = 0;
              st.cmdRevealIdx = 0;
            }
          }

          if (st.cmdText) {
            ctx.fillStyle = "rgba(59, 130, 246, 0.4)";
            ctx.font = `9px ${fontFamily}`;
            ctx.fillText(st.cmdText, paddingX, h - 9);
          }

          ctx.font = `${fontSize}px ${fontFamily}`;
          for (let i = 0; i < Math.min(st.revealIdx, totalChars); i++) {
            const p = positions[i];
            ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
            ctx.fillText(p.char, p.x - fontSize * 0.28, p.y + fontSize * 0.35);
          }

          if (st.revealIdx < totalChars && Math.floor(time / 500) % 2 === 0) {
            const cursorIdx = Math.min(st.revealIdx, totalChars - 1);
            if (cursorIdx >= 0 && cursorIdx < positions.length) {
              const cp = positions[cursorIdx];
              ctx.fillStyle = "#3b82f6";
              ctx.fillRect(cp.x + 2, cp.y - fontSize * 0.35, 6, fontSize * 0.75);
            }
          }
          break;
        }

        case "displaying": {
          ctx.font = `${fontSize}px ${fontFamily}`;
          for (const p of positions) {
            ctx.fillStyle = `rgba(148, 163, 184, ${p.alpha * 0.85})`;
            ctx.fillText(p.char, p.x - fontSize * 0.28, p.y + fontSize * 0.35);
          }

          const cmdFull = st.cmdText;
          st.cmdRevealIdx += dt * 0.03;
          const cmdCharsToShow = Math.min(Math.floor(st.cmdRevealIdx), cmdFull.length);
          if (cmdCharsToShow <= cmdFull.length) {
            ctx.fillStyle = "rgba(59, 130, 246, 0.5)";
            ctx.font = `9px ${fontFamily}`;
            ctx.fillText(cmdFull.slice(0, cmdCharsToShow), paddingX, h - 9);
          }

          if (Math.floor(time / 500) % 2 === 0) {
            ctx.fillStyle = "#3b82f6";
            const typed = cmdFull.slice(0, Math.min(cmdCharsToShow, cmdFull.length));
            const tw = ctx.measureText(typed).width;
            ctx.fillRect(paddingX + tw, h - 15, 6, 9);
          }

          if (time - st.startTime > DISPLAY_MS) {
            st.state = "sucking";
            st.suckerProgress = 0;
            st.startTime = time;
          }
          break;
        }

        case "sucking": {
          st.suckerProgress += dt / SUCK_DURATION;
          const p = Math.min(st.suckerProgress, 1);
          const ease = 1 - Math.pow(1 - p, 3);

          ctx.font = `${fontSize}px ${fontFamily}`;
          for (let i = 0; i < positions.length; i++) {
            const pos = positions[i];
            const tx = st.cx;
            const ty = st.cy - 4;
            const x = pos.x + (tx - pos.x) * ease;
            const y = pos.y + (ty - pos.y) * ease;
            const alpha = Math.max(0, 1 - ease * 1.2);
            if (alpha > 0.02) {
              ctx.globalAlpha = alpha;
              ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
              const scale = 1 - ease * 0.6;
              ctx.save();
              ctx.translate(x, y);
              ctx.scale(scale, scale);
              ctx.fillText(pos.char, -fontSize * 0.28, fontSize * 0.35);
              ctx.restore();
              ctx.globalAlpha = 1;
            }
          }

          if (p >= 1) {
            st.frameIdx = (st.frameIdx + 1) % FRAMES.length;
            st.cmdIdx = (st.cmdIdx + 1) % COMMANDS.length;
            st.charPositions = buildPositions(st.frameIdx);
            st.totalChars = st.charPositions.length;
            st.revealIdx = 0;
            st.timer = 0;
            st.state = "typing";
            st.cmdText = "";
            st.cmdRevealIdx = 0;
          }
          break;
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="rounded-xl"
        style={{ width: "100%", maxWidth: "380px", height: "auto", aspectRatio: "340/260" }}
      />
      <div
        className="absolute -inset-[1px] rounded-xl pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, transparent 50%, rgba(59,130,246,0.08) 100%)",
        }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617]">
      <BinaryRain />
      <Particles />
      <GridOverlay />
      <CircuitLines />

      <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-mono text-xs sm:text-sm text-primary tracking-[0.2em] uppercase mb-4 inline-flex items-center gap-2 border border-primary/20 rounded-full px-4 py-1.5 bg-primary/5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {EVENT_CONFIG.subTagline}
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight mt-4 leading-[0.95]"
            >
              <span>CTF</span>
              <br />
              <span className="text-gradient">{EVENT_CONFIG.name.replace("CTF ", "")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-muted-foreground mt-4 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              {EVENT_CONFIG.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="/register"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-transparent bg-primary text-primary-foreground hover:bg-primary/90 text-base font-semibold whitespace-nowrap transition-all outline-none select-none px-8 py-3.5 w-full sm:w-auto"
              >
                Register Now
              </Link>
              <Link
                href="#about"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-border/50 bg-background text-foreground hover:bg-surface text-base font-semibold whitespace-nowrap transition-all outline-none select-none px-8 py-3.5 w-full sm:w-auto"
              >
                Learn More
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-muted-foreground"
            >
              <div className="text-center">
                <p className="font-heading font-bold text-foreground text-lg">{EVENT_CONFIG.date}</p>
                <p className="font-mono text-xs">Date</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="font-heading font-bold text-foreground text-lg">{EVENT_CONFIG.venue}</p>
                <p className="font-mono text-xs">Venue</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6 lg:hidden flex items-center justify-center lg:justify-start gap-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
                <svg className="h-3.5 w-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                <span className="font-mono text-xs text-primary">Live Terminal</span>
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="hidden lg:flex items-center justify-center"
          >
            <ASCIITerminal />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Scroll to about"
        >
          <span className="font-mono text-xs">Scroll</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rotate-0">
            <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.a>
      </motion.div>
    </section>
  );
}
