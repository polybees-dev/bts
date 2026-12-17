import { useEffect, useRef, useState } from "react";
import { Hexagon, Zap, ShieldCheck, Activity, Wallet, X, Copy, Check, ChevronRight, Radio } from "lucide-react";
import type { Market } from "../lib/data";
import { fmtPrice } from "../lib/data";

/* ---------- scroll reveal ---------- */
export function useRevealRoot() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    const observeAll = () => document.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el));
    observeAll();
    const t = setTimeout(observeAll, 600);
    const t2 = setTimeout(observeAll, 1500);
    return () => { io.disconnect(); clearTimeout(t); clearTimeout(t2); };
  }, []);
}

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <div className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>{children}</div>;
}

/* ---------- logo ---------- */
export function HexLogo({ size = 40 }: { size?: number }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" width={size} height={size} className="animate-buzz">
        <defs>
          <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5FF" /><stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="hg2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFE08A" /><stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <path d="M24 2 42 12.5v23L24 46 6 35.5v-23z" fill="none" stroke="url(#hg1)" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M24 9 35 15.5v13L24 35 13 28.5v-13z" fill="rgba(0,229,255,.08)" stroke="url(#hg2)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M17 22l4 4 9-9" fill="none" stroke="#FFC835" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="2" r="2.2" fill="#00E5FF" />
        <circle cx="42" cy="12.5" r="1.8" fill="#FFC835" />
        <circle cx="6" cy="35.5" r="1.8" fill="#00E5FF" opacity=".7" />
      </svg>
      <div className="absolute inset-0 -z-10 blur-[14px] opacity-60" style={{ background: "radial-gradient(circle, rgba(0,229,255,.5), transparent 70%)" }} />
    </div>
  );
}

/* ---------- animated hive background ---------- */
export function HiveBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const onResize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    type P = { x: number; y: number; vx: number; vy: number; r: number; amber: boolean; tw: number };
    const N = Math.min(90, Math.floor(w / 16));
    const ps: P[] = Array.from({ length: N }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6, amber: Math.random() < 0.22, tw: Math.random() * Math.PI * 2,
    }));
    let raf = 0; let t = 0;
    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);
      // links
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y; const d = Math.hypot(dx, dy);
        if (d < 130) {
          ctx.strokeStyle = `rgba(0,229,255,${(1 - d / 130) * 0.14})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(ps[j].x, ps[j].y); ctx.stroke();
        }
      }
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy; p.tw += 0.05;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        const a = 0.35 + Math.sin(p.tw) * 0.25;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.amber ? `rgba(255,200,53,${a})` : `rgba(0,229,255,${a})`;
        ctx.shadowBlur = 8; ctx.shadowColor = p.amber ? "#FFC835" : "#00E5FF";
        ctx.fill(); ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 hex-bg-faint opacity-70" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-70" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(1000px 520px at 50% -8%, rgba(0,229,255,.14), transparent 65%), radial-gradient(800px 480px at 85% 30%, rgba(245,158,11,.08), transparent 60%), radial-gradient(900px 700px at 10% 80%, rgba(59,130,246,.09), transparent 60%), linear-gradient(180deg, rgba(5,7,13,.2), rgba(5,7,13,.86) 70%)" }} />
    </div>
  );
}

/* ---------- top ticker ---------- */
export function Ticker({ markets }: { markets: Market[] }) {
  const items = [...markets.slice(0, 12), ...markets.slice(0, 12)];
  return (
    <div className="relative z-40 border-b border-white/[0.06] bg-[#04060c]/90">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee-fast flex w-max items-center gap-8 px-4 py-1.5">
          {items.map((m, i) => {
            const up = m.change24h >= 0;
            return (
              <div key={i} className="flex items-center gap-2 font-mono2 text-[11px] whitespace-nowrap">
                <span className="text-slate-400 font-semibold">{m.symbol}</span>
                <span className="text-white">{fmtPrice(m)}</span>
                <span className={up ? "text-emerald-400" : "text-[#fb4d6d]"}>{up ? "▲" : "▼"} {Math.abs(m.change24h).toFixed(2)}%</span>
                <span className="ml-4 h-1 w-1 rounded-full bg-white/15" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------- navbar ---------- */
export function Navbar({ solPrice, onConnect, connected, onLaunch }: { solPrice: number; onConnect: () => void; connected: string | null; onLaunch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [["Markets", "#markets"], ["Terminal", "#terminal"], ["Stocks", "#stocks"], ["Fees", "#fees"], ["Agents", "#agents"], ["Feed", "#feed"]];
  return (
    <header className={`sticky top-0 z-40 transition-all ${scrolled ? "glass border-b border-white/[0.07] shadow-[0_12px_40px_-12px_rgba(0,0,0,.8)]" : "bg-transparent border-b border-transparent"}`}>
      <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-4 py-3 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <HexLogo size={36} />
          <div className="leading-none">
            <div className="font-display text-[18px] font-bold tracking-tight text-white">BIT<span className="text-[#00E5FF]">SWARM</span></div>
            <div className="font-mono2 text-[9px] tracking-[0.28em] text-[#FFC835]">HIVE TERMINAL</div>
          </div>
        </a>
        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white">{l}</a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono2 text-[11px] md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-blink" />
            <span className="text-slate-300">SOL</span>
            <span className="text-white font-semibold">${solPrice.toFixed(2)}</span>
            <span className="hidden text-slate-500 xl:inline">slot 312,884,112</span>
          </div>
          <button onClick={onConnect} className={`hidden items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition sm:flex ${connected ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" : "border-white/12 bg-white/[0.05] text-white hover:border-[#00E5FF]/50 hover:bg-[#00E5FF]/10"}`}>
            <Wallet size={15} />
            {connected ? `${connected.slice(0, 4)}…${connected.slice(-4)}` : "Connect"}
          </button>
          <button onClick={onLaunch} className="btn-hive flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-bold">
            Launch App <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------- section heading ---------- */
export function SectionHead({ kicker, title, sub, align = "center" }: { kicker: string; title: React.ReactNode; sub?: string; align?: "center" | "left" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className={`inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/25 bg-[#00E5FF]/[0.07] px-3.5 py-1.5 font-mono2 text-[11px] font-semibold tracking-[0.18em] text-[#00E5FF] ${align === "center" ? "" : ""}`}>
        <Hexagon size={12} /> {kicker}
      </div>
      <h2 className="font-display mt-4 text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-[44px]">{title}</h2>
      {sub && <p className="mt-4 text-[15px] leading-relaxed text-slate-400">{sub}</p>}
    </Reveal>
  );
}

/* ---------- count up ---------- */
export function CountUp({ to, decimals = 0, prefix = "", suffix = "", duration = 1400 }: { to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let started = false; let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        started = true;
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setV(to * eased);
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      }
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref}>{prefix}{v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

/* ---------- wallet modal ---------- */
export function WalletModal({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (w: string) => void }) {
  if (!open) return null;
  const wallets = [
    { n: "Phantom", d: "Most popular Solana wallet", c: "#AB9FF2", l: "P" },
    { n: "Backpack", d: "xNFT + perps ready", c: "#FF5C38", l: "B" },
    { n: "Solflare", d: "Pro trader suite", c: "#FC7228", l: "S" },
    { n: "Coinbase Wallet", d: "Smart wallet bridge", c: "#0052FF", l: "C" },
  ];
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="glass relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/10 p-6">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />
        <div className="flex items-center justify-between">
          <div>
            <div className="font-display text-lg font-bold text-white">Connect to the Hive</div>
            <div className="font-mono2 text-[11px] text-slate-400">7-day SIWS session · self-custodial</div>
          </div>
          <button onClick={onClose} className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"><X size={16} /></button>
        </div>
        <div className="mt-5 space-y-2.5">
          {wallets.map((w) => (
            <button key={w.n} onClick={() => onPick(w.n)} className="card-hover flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-left">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold text-white" style={{ background: `linear-gradient(135deg, ${w.c}, #0b1220)` }}>{w.l}</div>
              <div className="flex-1"><div className="text-[14px] font-semibold text-white">{w.n}</div><div className="text-[12px] text-slate-400">{w.d}</div></div>
              <ChevronRight size={16} className="text-slate-500" />
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-3 text-[12px] text-emerald-200">
          <ShieldCheck size={15} /> Non-custodial. BitSwarm can never move funds without your signature.
        </div>
      </div>
    </div>
  );
}

/* ---------- toasts ---------- */
export interface Toast { id: number; title: string; sub: string; side: "LONG" | "SHORT" | "INFO"; }
export function Toasts({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[90] flex w-[340px] flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} className="glass animate-[ticker-up_.35s_ease] rounded-xl border border-white/12 p-3.5 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className={`rounded-md px-2 py-0.5 font-mono2 text-[10px] font-bold ${t.side === "LONG" ? "bg-emerald-400/15 text-emerald-300" : t.side === "SHORT" ? "bg-[#fb4d6d]/15 text-[#ff8aa0]" : "bg-[#00E5FF]/15 text-[#00E5FF]"}`}>{t.side}</span>
            <span className="text-[13px] font-semibold text-white">{t.title}</span>
          </div>
          <div className="mt-1 font-mono2 text-[11px] text-slate-400">{t.sub}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- status pill ---------- */
export function StatusPill() {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-black/40 py-1.5 pl-2 pr-4 backdrop-blur">
      <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 font-mono2 text-[10px] font-bold text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-blink" /> OPERATIONAL</span>
      <span className="font-mono2 text-[11px] text-slate-300">1,247 foragers syncing · 12ms waggle</span>
      <Radio size={12} className="text-[#00E5FF]" />
    </div>
  );
}

export function Stat({ icon, value, label, sub }: { icon: React.ReactNode; value: React.ReactNode; label: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 backdrop-blur">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E5FF]/20 bg-[#00E5FF]/10 text-[#00E5FF]">{icon}</div>
      <div><div className="font-display text-[17px] font-bold leading-none text-white">{value}</div><div className="mt-1 font-mono2 text-[10px] tracking-[0.14em] text-slate-400">{label}</div>{sub && <div className="text-[11px] text-slate-500">{sub}</div>}</div>
    </div>
  );
}

export function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1400); }} className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 font-mono2 text-[11px] text-slate-300 hover:border-[#00E5FF]/40 hover:text-white">
      {ok ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}{ok ? "Copied" : "Copy"}
    </button>
  );
}

export { Zap, Activity, ShieldCheck };
