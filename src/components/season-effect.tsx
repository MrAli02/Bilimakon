
"use client";
import { useEffect, useRef } from "react";

export type Season = "auto" | "winter" | "spring" | "summer" | "autumn" | "off";
type G = CanvasRenderingContext2D;
type Sprite = {
  img: HTMLCanvasElement;
  flip?: boolean;
  sway?: boolean;
  scale?: number;
};

const TAU = Math.PI * 2;

// -32..32 koordinatali rasm yaratadi
function sprite(paint: (g: G) => void, extra: Partial<Sprite> = {}): Sprite {
  const img = document.createElement("canvas");
  img.width = img.height = 128;
  const g = img.getContext("2d")!;
  g.scale(2, 2);
  g.translate(32, 32);
  paint(g);
  return { img, ...extra };
}

function dot(g: G, x: number, y: number, r: number, color: string | CanvasGradient) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
}

function oval(g: G, x: number, y: number, rx: number, ry: number, angle: number, color: string | CanvasGradient) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, angle, 0, TAU);
  g.fill();
}

function gradient(g: G, r: number, inner: string, outer: string) {
  const fill = g.createRadialGradient(0, 0, 0, 0, 0, r);
  fill.addColorStop(0, inner);
  fill.addColorStop(1, outer);
  return fill;
}

/* ---------- QISH ---------- */
const snow = (branches: number[][]) =>
  sprite((g) => {
    g.strokeStyle = "#fff";
    g.lineWidth = 2.6;
    g.lineCap = "round";
    g.shadowColor = "#60a5fa";
    g.shadowBlur = 8;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -27);
      for (const [d, l] of branches) {
        g.moveTo(-l * 0.87, -d - l * 0.5);
        g.lineTo(0, -d);
        g.lineTo(l * 0.87, -d - l * 0.5);
      }
      g.stroke();
      g.rotate(Math.PI / 3);
    }
  });

/* ---------- BAHOR: gullar ---------- */
function petal(g: G) {
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(-17, -7, -19, -30, -6, -30);
  g.lineTo(0, -25);
  g.lineTo(6, -30);
  g.bezierCurveTo(19, -30, 17, -7, 0, 0);
  g.fill();
}

// Bodom guli
const blossom = (inner: string, outer: string) =>
  sprite((g) => {
    g.shadowColor = outer;
    g.shadowBlur = 10;
    g.fillStyle = gradient(g, 30, inner, outer);
    for (let i = 0; i < 5; i++) {
      petal(g);
      g.rotate(TAU / 5);
    }
    g.shadowBlur = 0;
    dot(g, 0, 0, 7, "#e11d74");
    for (let i = 0; i < 5; i++) {
      dot(g, 0, -10, 2.8, "#fde047");
      g.rotate(TAU / 5);
    }
  });

// O'rik guli
const apricot = (inner: string, outer: string) =>
  sprite((g) => {
    g.shadowColor = outer;
    g.shadowBlur = 9;
    const fill = gradient(g, 27, inner, outer);
    for (let i = 0; i < 5; i++) {
      oval(g, 0, -14.5, 10, 12.5, 0, fill);
      g.rotate(TAU / 5);
    }
    g.shadowBlur = 0;
    dot(g, 0, 0, 5.5, "#be185d");
    g.strokeStyle = "#f472b6";
    g.lineWidth = 0.9;
    g.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      g.beginPath();
      g.moveTo(0, -4);
      g.lineTo(0, -11);
      g.stroke();
      dot(g, 0, -11.5, 1.4, "#fde047");
      g.rotate(TAU / 12);
    }
  });

// Nargiz
const narcissus = () =>
  sprite((g) => {
    g.shadowColor = "#fde68a";
    g.shadowBlur = 8;
    for (let i = 0; i < 6; i++) {
      oval(g, 0, -17, 7.5, 13, 0, "#fffdf5");
      g.rotate(TAU / 6);
    }
    g.shadowBlur = 0;
    dot(g, 0, 0, 9.5, gradient(g, 9.5, "#fde047", "#f59e0b"));
    g.strokeStyle = "#ea580c";
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(0, 0, 8.8, 0, TAU);
    g.stroke();
    dot(g, 0, 0, 5, "#f97316");
    dot(g, 0, 0, 2.6, "#9a3412");
  });

// Binafsha
const violet = () =>
  sprite((g) => {
    g.shadowColor = "#a78bfa";
    g.shadowBlur = 8;
    const fill = gradient(g, 27, "#ddd6fe", "#7c3aed");
    for (let i = 0; i < 5; i++) {
      oval(g, 0, -15, 10, 13, 0, fill);
      g.rotate(TAU / 5);
    }
    g.shadowBlur = 0;
    g.strokeStyle = "#4c1d95";
    g.lineWidth = 1;
    g.lineCap = "round";
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.moveTo(0, -7);
      g.lineTo(0, -16);
      g.stroke();
      g.rotate(TAU / 5);
    }
    dot(g, 0, 0, 6, "#fde047");
    dot(g, 0, 0, 2.6, "#ffffff");
  });

const tulip = (light: string, dark: string) =>
  sprite((g) => {
    g.strokeStyle = "#22c55e";
    g.lineWidth = 4;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(0, 6);
    g.lineTo(0, 29);
    g.stroke();
    oval(g, 8, 19, 4, 11, 0.6, "#4ade80");

    g.shadowColor = light;
    g.shadowBlur = 8;
    g.fillStyle = dark;
    g.beginPath();
    g.moveTo(-18, -24);
    g.quadraticCurveTo(-10, -18, -7, -16);
    g.quadraticCurveTo(-4, -26, 0, -30);
    g.quadraticCurveTo(4, -26, 7, -16);
    g.quadraticCurveTo(10, -18, 18, -24);
    g.bezierCurveTo(24, 16, -24, 16, -18, -24);
    g.fill();
    g.shadowBlur = 0;
    oval(g, 0, -8, 8, 17, 0, light);
  }, { sway: true, scale: 1.2 });

const loosePetal = () =>
  sprite((g) => {
    g.translate(0, 26);
    g.scale(1.1, 1.75);
    g.fillStyle = "#f9a8d4";
    petal(g);
  }, { flip: true, scale: 0.8 });

/* ---------- YOZ: gullar ---------- */
const flower = (count: number, length: number, color: string, core: string, coreSize: number) =>
  sprite((g) => {
    g.shadowColor = color;
    g.shadowBlur = 8;
    for (let i = 0; i < count; i++) {
      oval(g, 0, -16, length, 13, 0, color);
      g.rotate(TAU / count);
    }
    g.shadowBlur = 0;
    dot(g, 0, 0, coreSize, core);
    dot(g, -2, -2, coreSize * 0.45, "rgba(255,255,255,0.25)");
  });

// Kungaboqar
const sunflower = () =>
  sprite((g) => {
    g.shadowColor = "#f59e0b";
    g.shadowBlur = 9;
    for (let i = 0; i < 16; i++) {
      oval(g, 0, -20, 5, 10.5, 0, "#f59e0b");
      g.rotate(TAU / 16);
    }
    g.rotate(TAU / 32);
    for (let i = 0; i < 16; i++) {
      oval(g, 0, -18, 4.8, 9.5, 0, "#fbbf24");
      g.rotate(TAU / 16);
    }
    g.shadowBlur = 0;
    dot(g, 0, 0, 12.5, gradient(g, 12.5, "#92400e", "#451a03"));
    for (let n = 1; n < 46; n++) {
      const r = 1.75 * Math.sqrt(n);
      const a = n * 2.399963;
      dot(g, Math.cos(a) * r, Math.sin(a) * r, 0.85, n % 2 ? "#a16207" : "#292524");
    }
  });

// Moychechak
const chamomile = () =>
  sprite((g) => {
    g.shadowColor = "#bfdbfe";
    g.shadowBlur = 7;
    for (let i = 0; i < 16; i++) {
      oval(g, 0, -19, 3.8, 10.5, 0, "#ffffff");
      g.rotate(TAU / 16);
    }
    g.shadowBlur = 0;
    dot(g, 0, 0, 8.5, gradient(g, 8.5, "#fde047", "#eab308"));
    dot(g, -2, -2, 3, "rgba(255,255,255,0.3)");
  });

// Bug'doygul
const cornflower = () =>
  sprite((g) => {
    g.shadowColor = "#3b82f6";
    g.shadowBlur = 8;
    for (let i = 0; i < 10; i++) {
      oval(g, 0, -19, 3.6, 11, 0, "#60a5fa");
      g.rotate(TAU / 10);
    }
    g.rotate(TAU / 20);
    for (let i = 0; i < 10; i++) {
      oval(g, 0, -13, 3.4, 8, 0, "#2563eb");
      g.rotate(TAU / 10);
    }
    g.shadowBlur = 0;
    dot(g, 0, 0, 5, "#4c1d95");
    dot(g, 0, 0, 2.4, "#a78bfa");
  });

// Lavanda
const lavender = () =>
  sprite((g) => {
    g.strokeStyle = "#65a30d";
    g.lineWidth = 2.4;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(0, 30);
    g.lineTo(0, -6);
    g.stroke();
    oval(g, -6, 20, 2.5, 8, -0.7, "#84cc16");
    oval(g, 6, 24, 2.5, 8, 0.7, "#84cc16");
    g.shadowColor = "#a78bfa";
    g.shadowBlur = 6;
    for (let y = 2, i = 0; y > -26; y -= 4.6, i++) {
      const w = 1 + (y + 26) * 0.012;
      oval(g, -3.6 * w, y, 3, 5, -0.5, i % 2 ? "#8b5cf6" : "#a78bfa");
      oval(g, 3.6 * w, y - 2, 3, 5, 0.5, i % 2 ? "#a78bfa" : "#7c3aed");
    }
    oval(g, 0, -29, 2.8, 5, 0, "#c4b5fd");
  }, { sway: true, scale: 1.15 });

const rose = (light: string, dark: string) =>
  sprite((g) => {
    g.shadowColor = light;
    g.shadowBlur = 8;
    for (let i = 0; i < 5; i++) {
      oval(g, 0, -14, 15, 14, 0, dark);
      g.rotate(TAU / 5);
    }
    g.shadowBlur = 0;
    g.rotate(TAU / 10);
    for (let i = 0; i < 5; i++) {
      oval(g, 0, -9, 10, 9, 0, light);
      g.rotate(TAU / 5);
    }
    dot(g, 0, 0, 11, dark);
    g.strokeStyle = light;
    g.lineWidth = 2.5;
    g.lineCap = "round";
    for (const [r, start] of [[8, 0], [4.5, 2.5], [1.5, 4.5]]) {
      g.beginPath();
      g.arc(0, 0, r, start, start + 4.2);
      g.stroke();
    }
  });

/* ---------- KUZ ---------- */
const maple = (light: string, dark: string) =>
  sprite((g) => {
    const half = [[0, -30], [6, -18], [13, -21], [11, -8], [22, -16], [23, -10], [30, -9], [20, 2], [23, 7], [7, 8], [1, 13]];
    g.fillStyle = gradient(g, 30, light, dark);
    g.beginPath();
    half.forEach(([x, y]) => g.lineTo(x, y));
    [...half].reverse().forEach(([x, y]) => g.lineTo(-x, y));
    g.fill();
    g.strokeStyle = "#7c2d12";
    g.lineWidth = 1.2;
    g.beginPath();
    for (const [x, y] of [[0, -24], [22, -11], [-22, -11], [16, 4], [-16, 4], [0, 29]]) {
      g.moveTo(0, 7);
      g.lineTo(x, y);
    }
    g.stroke();
  }, { flip: true });

const leaf = (light: string, dark: string) =>
  sprite((g) => {
    const fill = g.createLinearGradient(-14, -20, 14, 20);
    fill.addColorStop(0, light);
    fill.addColorStop(1, dark);
    g.fillStyle = fill;
    g.beginPath();
    g.moveTo(0, -29);
    g.quadraticCurveTo(24, -6, 0, 22);
    g.quadraticCurveTo(-24, -6, 0, -29);
    g.fill();
    g.strokeStyle = "#7c2d12";
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(0, -24);
    g.lineTo(0, 30);
    for (const y of [-12, -2, 8]) {
      g.moveTo(9, y - 7);
      g.lineTo(0, y);
      g.lineTo(-9, y - 7);
    }
    g.stroke();
  }, { flip: true });

/* ---------- SOZLAMALAR ---------- */
const SEASONS = {
  winter: {
    speed: 0.8,
    size: [7, 10],
    make: () => [
      snow([[11, 8], [19, 6]]),
      snow([[15, 11]]),
      snow([[8, 5], [15, 8], [22, 4]])
    ],
  },
    spring: {
    speed: 0.75,
    size: [6, 8],
    make: () => [
      apricot("#ffffff", "#f9a8d4"),
    ],
  },
  summer: {
    speed: 0.6,
    size: [6, 8],
    make: () => [
      sunflower(),
    ],
  },
  autumn: {
    speed: 1,
    size: [10, 11],
    make: () => [
      maple("#fbbf24", "#ea580c"),
      leaf("#fde047", "#d97706"),
      maple("#f97316", "#b91c1c"),
      leaf("#fb923c", "#9a3412"),
    ],
  },
};

export default function SeasonEffect({ season = "auto" }: { season?: Season }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (season === "off") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const m = new Date().getMonth();
    const current = season !== "auto" ? season
      : m === 11 || m < 2 ? "winter" : m < 5 ? "spring" : m < 8 ? "summer" : "autumn";
    const style = SEASONS[current];
    const sprites = style.make();

    let W = 0;
    let H = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = window.innerWidth < 768;
const count = isMobile ? 10 : 42;
    const parts = Array.from({ length: count }, (_, i) => {
      const z = Math.random();
      const s = sprites[i % sprites.length];
      return {
        s,
        x: Math.random() * W,
        y: Math.random() * H,
        z,
        size: (style.size[0] + z * z * style.size[1]) * (s.scale ?? 1),
        a: Math.random() * TAU,
        rot: Math.random() * TAU,
        spin: (Math.random() - 0.5) * 0.025,
        v: 0.5 + z * 0.8,
      };
    });

    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const k = Math.max(0, Math.min((now - last) / 16.67, 3));
      last = now;
      ctx.clearRect(0, 0, W, H);

      for (const p of parts) {
        p.a += 0.012 * k;
        p.rot += p.spin * k;
        p.y += style.speed * p.v * k;
        p.x += Math.sin(p.a) * (p.s.flip ? 1 : 0.5) * k;
        if (p.y > H + 30) {
          p.y = -30;
          p.x = Math.random() * W;
        }

        ctx.save();
        ctx.globalAlpha = isMobile ? 0.3 + p.z * 0.3 : 0.6 + p.z * 0.4;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.s.sway ? Math.sin(p.a * 2) * 0.35 : p.rot);
        if (p.s.flip) ctx.scale(Math.max(0.2, Math.abs(Math.cos(p.a * 2))), 1);
        ctx.drawImage(p.s.img, -p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [season]);

  return <canvas ref={ref} aria-hidden className="fixed inset-0 h-full w-full pointer-events-none z-[40] md:z-[60]" />;
}
