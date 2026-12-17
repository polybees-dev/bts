import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ArrowDownRight, Crosshair, Settings2, Fuel, Clock3, Layers, Plus, Minus, Wallet } from "lucide-react";
import type { Market } from "../lib/data";
import { fmtPrice, fmtCompact } from "../lib/data";
import type { Toast } from "./chrome";

interface Candle { o: number; h: number; l: number; c: number; v: number }
interface Position { id: number; mid: string; symbol: string; side: "LONG" | "SHORT"; entry: number; mark: number; margin: number; lev: number; liq: number; notional: number }

function genCandles(price: number, vol: number, n = 96): Candle[] {
  const out: Candle[] = [];
  let p = price * (1 - vol * 18);
  for (let i = 0; i < n; i++) {
    const drift = Math.sin(i / 9) * vol * 0.6 + (Math.random() - 0.48) * vol * 3;
    const o = p;
    const c = o * (1 + drift);
    const h = Math.max(o, c) * (1 + Math.random() * vol * 0.9);
    const l = Math.min(o, c) * (1 - Math.random() * vol * 0.9);
    out.push({ o, h, l, c, v: Math.random() * 100 + 20 });
    p = c;
  }
  // pin last close near price
  const last = out[out.length - 1];
  const k = price / last.c;
  out.forEach((cd) => { cd.o *= k; cd.h *= k; cd.l *= k; cd.c *= k; });
  return out;
}

function Spark({ data, w = 76, h = 24, up }: { data: number[]; w?: number; h?: number; up: boolean }) {
  const pts = useMemo(() => {
    const min = Math.min(...data), max = Math.max(...data);
    const r = max - min || 1;
    return data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / r) * (h - 3) - 1.5}`).join(" ");
  }, [data, w, h]);
  return (
    <svg width={w} height={h} className="shrink-0 overflow-visible">
      <polyline points={pts} fill="none" stroke={up ? "#34d399" : "#fb4d6d"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Terminal({ markets, selectedId, setSelectedId, pushToast, connected, onConnect }: {
  markets: Market[]; selectedId: string; setSelectedId: (id: string) => void;
  pushToast: (t: Omit<Toast, "id">) => void; connected: string | null; onConnect: () => void;
}) {
  const market = markets.find((m) => m.id === selectedId) ?? markets[0];
  const [side, setSide] = useState<"LONG" | "SHORT">("LONG");
  const [lev, setLev] = useState(10);
  const [margin, setMargin] = useState("250");
  const [otype, setOtype] = useState<"Market" | "Limit" | "Stop" | "TWAP">("Market");
  const [tf, setTf] = useState("5m");
  const [candles, setCandles] = useState<Candle[]>(() => genCandles(market.price, market.vol));
  const [hover, setHover] = useState<number | null>(null);
  const [positions, setPositions] = useState<Position[]>([
    { id: 1, mid: "sol-perp", symbol: "SOL-PERP", side: "LONG", entry: 131.42, mark: 142.38, margin: 420, lev: 12, liq: 120.18, notional: 5040 },
    { id: 2, mid: "nvda-x", symbol: "NVDAx", side: "LONG", entry: 178.9, mark: 187.22, margin: 800, lev: 5, liq: 143.9, notional: 4000 },
  ]);
  const [tick, setTick] = useState(0);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // regen candles on market / tf switch
  useEffect(() => {
    const mult = tf === "1m" ? 0.5 : tf === "5m" ? 1 : tf === "15m" ? 1.7 : tf === "1H" ? 2.6 : 3.6;
    setCandles(genCandles(market.price, market.vol * mult));
    setHover(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, tf]);

  // redraw on resize
  useEffect(() => {
    const onR = () => setTick((t) => t + 1);
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);

  // live update last candle from market price
  useEffect(() => {
    setCandles((prev) => {
      if (!prev.length) return prev;
      const next = [...prev];
      const last = { ...next[next.length - 1] };
      last.c = market.price;
      last.h = Math.max(last.h, market.price);
      last.l = Math.min(last.l, market.price);
      next[next.length - 1] = last;
      return next;
    });
    setTick((t) => {
      const nt = t + 1;
      if (nt % 7 === 0) {
        setCandles((prev) => {
          const last = prev[prev.length - 1];
          const o = last.c;
          const c = market.price;
          const nc: Candle = { o, h: Math.max(o, c) * 1.0006, l: Math.min(o, c) * 0.9994, c, v: 40 + Math.random() * 80 };
          return [...prev.slice(-95), nc];
        });
      }
      return nt;
    });
    // keep position marks fresh
    setPositions((ps) => ps.map((p) => {
      const m = markets.find((x) => x.id === p.mid);
      return m ? { ...p, mark: m.price } : p;
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [market.price]);

  // orderbook derived
  const book = useMemo(() => {
    const mk = (off: number) => {
      const px = market.price * (1 + off);
      return { px, sz: Math.random() * 420 + 20, n: Math.floor(Math.random() * 14 + 2) };
    };
    const asks = Array.from({ length: 9 }, (_, i) => mk((i + 1) * 0.00045)).reverse();
    const bids = Array.from({ length: 9 }, (_, i) => mk(-(i + 1) * 0.00045));
    const maxSz = Math.max(...asks.map((a) => a.sz), ...bids.map((a) => a.sz));
    return { asks, bids, maxSz };
  }, [market.price, tick % 3]);

  const trades = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i, px: market.price * (1 + (Math.random() - 0.5) * 0.0012),
      sz: Math.random() * (market.type === "perp" ? 180 : 24) + 0.5,
      side: Math.random() > 0.48 ? "B" : "S", t: `${String(Math.floor(Math.random() * 59)).padStart(2, "0")}.${Math.floor(Math.random() * 9)}s`,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Math.floor(tick / 2), market.id]);

  // chart draw
  useEffect(() => {
    const cv = chartRef.current, wrap = wrapRef.current;
    if (!cv || !wrap) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = wrap.clientWidth, H = wrap.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + "px"; cv.style.height = H + "px";
    const ctx = cv.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);
    // grid
    ctx.strokeStyle = "rgba(148,197,255,.07)"; ctx.lineWidth = 1;
    ctx.fillStyle = "rgba(148,163,184,.7)"; ctx.font = "10px JetBrains Mono";
    const rows = 5;
    const all = candles.flatMap((c) => [c.h, c.l]);
    let hi = Math.max(...all), lo = Math.min(...all);
    const pad = (hi - lo) * 0.14 || hi * 0.002; hi += pad; lo -= pad;
    for (let i = 0; i <= rows; i++) {
      const y = (i / rows) * (H - 28) + 8;
      ctx.beginPath(); ctx.moveTo(44, y); ctx.lineTo(W - 64, y); ctx.stroke();
      const pv = hi - (i / rows) * (hi - lo);
      ctx.fillText(market.decimals >= 6 ? pv.toFixed(6) : pv.toLocaleString("en-US", { maximumFractionDigits: market.decimals <= 2 ? 2 : 4 }), 2, y + 3);
    }
    const n = candles.length;
    const plotW = W - 44 - 64, cw = plotW / n;
    const yOf = (p: number) => 8 + ((hi - p) / (hi - lo)) * (H - 28);
    // volume
    const vmax = Math.max(...candles.map((c) => c.v));
    candles.forEach((c, i) => {
      const vh = (c.v / vmax) * 34;
      ctx.fillStyle = c.c >= c.o ? "rgba(52,211,153,.22)" : "rgba(251,77,109,.22)";
      ctx.fillRect(44 + i * cw + cw * 0.18, H - 8 - vh, cw * 0.64, vh);
    });
    // MA lines
    const ma = (p: number) => {
      if (candles.length < p) return;
      ctx.beginPath();
      const col = p === 9 ? "#00E5FF" : "#FFC835";
      ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.setLineDash([]);
      candles.forEach((_, i) => {
        if (i < p - 1) return;
        const avg = candles.slice(i - p + 1, i + 1).reduce((s, c) => s + c.c, 0) / p;
        const x = 44 + i * cw + cw / 2, y = yOf(avg);
        i === p - 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.stroke();
    };
    ma(9); ma(21);
    // candles
    candles.forEach((c, i) => {
      const up = c.c >= c.o;
      const x = 44 + i * cw + cw / 2;
      ctx.strokeStyle = up ? "#34d399" : "#fb4d6d"; ctx.lineWidth = Math.max(1, cw * 0.14);
      ctx.beginPath(); ctx.moveTo(x, yOf(c.h)); ctx.lineTo(x, yOf(c.l)); ctx.stroke();
      const bw = Math.max(2, cw * 0.58);
      const yO = yOf(c.o), yC = yOf(c.c);
      ctx.fillStyle = up ? "#34d399" : "#fb4d6d";
      const top = Math.min(yO, yC);
      ctx.fillRect(x - bw / 2, top, bw, Math.max(1.5, Math.abs(yC - yO)));
      if (hover === i) {
        ctx.fillStyle = "rgba(0,229,255,.12)";
        ctx.fillRect(44 + i * cw, 0, cw, H - 8);
      }
    });
    // last price line
    const lp = market.price, ly = yOf(lp);
    const up = candles[candles.length - 1].c >= candles[candles.length - 1].o;
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = up ? "rgba(52,211,153,.7)" : "rgba(251,77,109,.7)";
    ctx.beginPath(); ctx.moveTo(44, ly); ctx.lineTo(W - 64, ly); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = up ? "#059669" : "#be123c";
    const label = market.decimals >= 6 ? lp.toFixed(7) : lp.toLocaleString("en-US", { maximumFractionDigits: market.decimals });
    const tw = ctx.measureText(label).width + 12;
    ctx.beginPath(); ctx.roundRect(W - 64, ly - 10, Math.max(58, tw), 20, 5); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.fillText(label, W - 58, ly + 3.5);
    // hover crosshair price
    if (hover != null && candles[hover]) {
      const c = candles[hover];
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.font = "10px JetBrains Mono";
      ctx.fillText(`O ${c.o.toFixed(4)}  H ${c.h.toFixed(4)}  L ${c.l.toFixed(4)}  C ${c.c.toFixed(4)}`, 50, 18);
    }
    // entry markers for positions on this market
    positions.filter((p) => p.mid === market.id).forEach((p) => {
      const y = yOf(p.entry);
      ctx.fillStyle = p.side === "LONG" ? "#34d399" : "#fb4d6d";
      ctx.beginPath(); ctx.moveTo(44, y); ctx.lineTo(52, y - 5); ctx.lineTo(52, y + 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = p.side === "LONG" ? "rgba(52,211,153,.5)" : "rgba(251,77,109,.5)";
      ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(44, y); ctx.lineTo(W - 64, y); ctx.stroke(); ctx.setLineDash([]);
    });
  }, [candles, hover, market, positions]);

  const onMouseMove = (e: React.MouseEvent) => {
    const wrap = wrapRef.current; if (!wrap) return;
    const r = wrap.getBoundingClientRect();
    const x = e.clientX - r.left - 44;
    const plotW = r.width - 44 - 64;
    const idx = Math.floor((x / plotW) * candles.length);
    setHover(idx >= 0 && idx < candles.length ? idx : null);
  };

  const marginNum = parseFloat(margin) || 0;
  const notional = marginNum * lev;
  const estQty = market.price > 0 ? notional / market.price : 0;
  const liq = side === "LONG" ? market.price * (1 - 1 / lev + 0.004) : market.price * (1 + 1 / lev - 0.004);
  const feeBps = 5;
  const estFee = (notional * feeBps) / 10000;

  const placeOrder = () => {
    if (!connected) { onConnect(); return; }
    if (marginNum <= 0) { pushToast({ title: "Enter margin first", sub: "Minimum 10 USDC per forager order", side: "INFO" }); return; }
    const p: Position = { id: Date.now(), mid: market.id, symbol: market.symbol, side, entry: market.price, mark: market.price, margin: marginNum, lev, liq, notional };
    setPositions((ps) => [p, ...ps].slice(0, 6));
    pushToast({ title: `${side} ${estQty.toFixed(estQty < 1 ? 4 : 2)} ${market.symbol} @ ${lev}x`, sub: `${otype} filled @ ${fmtPrice(market)} · fee $${estFee.toFixed(2)} · liq ${liq.toLocaleString()}`, side });
  };

  const totalPnl = positions.reduce((s, p) => {
    const dir = p.side === "LONG" ? 1 : -1;
    return s + ((p.mark - p.entry) / p.entry) * dir * p.notional;
  }, 0);
  const totalMargin = positions.reduce((s, p) => s + p.margin, 0) || 1;

  return (
    <div id="terminal" className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070c18]/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/70 to-transparent" />
      {/* window bar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.07] bg-black/30 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#fb4d6d]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FFC835]" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex items-center gap-2 font-mono2 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-1 text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-blink" /> MAINNET · SLOT 312.88M</span>
          <span className="hidden items-center gap-1 md:flex"><Fuel size={12} /> $0.0004</span>
          <span className="hidden items-center gap-1 lg:flex"><Clock3 size={12} /> 400ms finality</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {(["1m", "5m", "15m", "1H", "4H"] as const).map((t) => (
            <button key={t} onClick={() => setTf(t)} className={`rounded-md border px-2 py-1 font-mono2 text-[11px] transition ${tf === t ? "tab-active border" : "border-transparent text-slate-400 hover:text-white"}`}>{t}</button>
          ))}
          <button className="rounded-md border border-white/10 p-1.5 text-slate-400 hover:text-white"><Crosshair size={14} /></button>
          <button className="rounded-md border border-white/10 p-1.5 text-slate-400 hover:text-white"><Settings2 size={14} /></button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[240px_1fr_300px]">
        {/* market list */}
        <div className="hidden border-r border-white/[0.07] lg:block">
          <div className="border-b border-white/[0.06] p-3">
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-black/30 p-1 text-[11px] font-semibold">
              {(["perp", "spot", "stock"] as const).map((t) => (
                <span key={t} className="flex-1 rounded-md px-2 py-1 text-center uppercase tracking-wider text-slate-500">{t === "perp" ? "Perps" : t === "spot" ? "Spot" : "Stocks"}</span>
              ))}
            </div>
          </div>
          <div className="max-h-[520px] overflow-y-auto">
            {markets.map((m) => {
              const active = m.id === market.id;
              const up = m.change24h >= 0;
              return (
                <button key={m.id} onClick={() => setSelectedId(m.id)} className={`flex w-full items-center gap-2.5 border-b border-white/[0.04] px-3 py-2.5 text-left transition ${active ? "bg-[#00E5FF]/[0.08]" : "hover:bg-white/[0.03]"}`}>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-[13px] font-bold text-[#04060c]" style={{ background: `linear-gradient(135deg, ${m.color}, #0b1220 160%)`, color: "#fff", border: "1px solid rgba(255,255,255,.15)" }}>{m.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-bold text-white">{m.symbol}</span>
                    <span className="block truncate font-mono2 text-[10px] text-slate-500">Vol ${fmtCompact(m.volume24h)}M {m.leverageMax > 1 ? `· ${m.leverageMax}x` : ""}</span>
                  </span>
                  <span className="text-right">
                    <span className={`block font-mono2 text-[12px] font-semibold ${up ? "text-emerald-300" : "text-[#ff8aa0]"}`}>{fmtPrice(m)}</span>
                    <span className={`font-mono2 text-[10px] ${up ? "text-emerald-400/80" : "text-[#fb4d6d]/80"}`}>{up ? "+" : ""}{m.change24h.toFixed(2)}%</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* chart + positions */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-white/[0.06] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl font-display font-bold text-white" style={{ background: `linear-gradient(135deg, ${market.color}, #0b1220 170%)`, border: "1px solid rgba(255,255,255,.15)" }}>{market.icon}</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-[16px] font-bold text-white">{market.symbol}</span>
                  <span className="rounded bg-[#FFC835]/15 px-1.5 py-0.5 font-mono2 text-[10px] font-bold text-[#FFC835]">{market.leverageMax > 1 ? `${market.leverageMax}x CROSS` : "SPOT"}</span>
                </div>
                <div className="font-mono2 text-[11px] text-slate-400">{market.name} · Pyth sub-second oracle</div>
              </div>
            </div>
            <div className="flex items-center gap-5 font-mono2">
              <div><div className={`text-[18px] font-bold ${market.change24h >= 0 ? "text-emerald-300" : "text-[#ff8aa0]"}`}>{fmtPrice(market)}</div><div className="text-[10px] text-slate-500">MARK PRICE</div></div>
              <div className="hidden sm:block"><div className={`text-[13px] font-semibold ${market.change24h >= 0 ? "text-emerald-300" : "text-[#ff8aa0]"}`}>{market.change24h >= 0 ? "+" : ""}{market.change24h.toFixed(2)}%</div><div className="text-[10px] text-slate-500">24H CHANGE</div></div>
              <div className="hidden md:block"><div className="text-[13px] text-white">${fmtCompact(market.volume24h)}M</div><div className="text-[10px] text-slate-500">24H VOLUME</div></div>
              <div className="hidden md:block"><div className="text-[13px] text-[#FFC835]">{market.funding != null ? (market.funding * 100).toFixed(3) + "%" : "—"}</div><div className="text-[10px] text-slate-500">FUNDING 1H</div></div>
            </div>
            <div className="ml-auto lg:hidden">
              <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="rounded-lg border border-white/10 bg-black/40 px-2 py-1.5 font-mono2 text-[12px] text-white">
                {markets.map((m) => <option key={m.id} value={m.id}>{m.symbol}</option>)}
              </select>
            </div>
          </div>

          <div ref={wrapRef} onMouseMove={onMouseMove} onMouseLeave={() => setHover(null)} className="relative h-[340px] cursor-crosshair sm:h-[380px]">
            <canvas ref={chartRef} className="absolute inset-0" />
            <div className="absolute left-3 top-2.5 flex items-center gap-2 font-mono2 text-[10px]">
              <span className="flex items-center gap-1.5 rounded bg-black/50 px-2 py-1 text-[#00E5FF]"><span className="h-1 w-4 rounded bg-[#00E5FF]" /> MA 9</span>
              <span className="flex items-center gap-1.5 rounded bg-black/50 px-2 py-1 text-[#FFC835]"><span className="h-1 w-4 rounded bg-[#FFC835]" /> MA 21</span>
            </div>
          </div>

          {/* positions */}
          <div className="border-t border-white/[0.06]">
            <div className="flex items-center gap-4 px-4 pt-2.5 font-mono2 text-[11px]">
              <span className="border-b-2 border-[#00E5FF] pb-1.5 font-bold text-white">POSITIONS ({positions.length})</span>
              <span className="pb-1.5 text-slate-500">OPEN ORDERS (3)</span>
              <span className="hidden pb-1.5 text-slate-500 sm:inline">HISTORY</span>
              <span className={`ml-auto pb-1.5 font-bold ${totalPnl >= 0 ? "text-emerald-300" : "text-[#ff8aa0]"}`}>Total {totalPnl >= 0 ? "+" : ""}${totalPnl.toFixed(2)} ({((totalPnl / totalMargin) * 100).toFixed(2)}%)</span>
            </div>
            <div className="overflow-x-auto px-2 pb-3">
              <table className="w-full min-w-[620px] font-mono2 text-[11px]">
                <thead><tr className="text-left text-slate-500">
                  {["MARKET", "SIDE", "ENTRY", "MARK", "SIZE", "MARGIN × LEV", "LIQ", "PNL"].map((h) => <th key={h} className="px-2 py-2 font-medium">{h}</th>)}
                </tr></thead>
                <tbody>
                  {positions.map((p) => {
                    const dir = p.side === "LONG" ? 1 : -1;
                    const pnl = ((p.mark - p.entry) / p.entry) * dir * p.notional;
                    const roe = (pnl / p.margin) * 100;
                    const up = pnl >= 0;
                    return (
                      <tr key={p.id} className="border-t border-white/[0.05] text-slate-300 hover:bg-white/[0.02]">
                        <td className="px-2 py-2 font-bold text-white">{p.symbol}</td>
                        <td className="px-2 py-2"><span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${p.side === "LONG" ? "bg-emerald-400/15 text-emerald-300" : "bg-[#fb4d6d]/15 text-[#ff8aa0]"}`}>{p.side} {p.lev}x</span></td>
                        <td className="px-2 py-2">{p.entry.toLocaleString()}</td>
                        <td className="px-2 py-2 text-white">{p.mark.toLocaleString()}</td>
                        <td className="px-2 py-2">${p.notional.toFixed(0)}</td>
                        <td className="px-2 py-2">${p.margin.toFixed(0)}</td>
                        <td className="px-2 py-2 text-[#FFC835]">{p.liq.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        <td className={`px-2 py-2 font-bold ${up ? "text-emerald-300" : "text-[#ff8aa0]"}`}>{up ? "+" : ""}${pnl.toFixed(2)} ({roe.toFixed(1)}%)</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* order form + book */}
        <div className="border-t border-white/[0.07] lg:border-l lg:border-t-0">
          <div className="grid grid-cols-2 gap-1 p-3">
            <button onClick={() => setSide("LONG")} className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-bold transition ${side === "LONG" ? "bg-emerald-400 text-[#03130c] shadow-[0_8px_24px_-6px_rgba(52,211,153,.6)]" : "border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"}`}><ArrowUpRight size={15} /> Long</button>
            <button onClick={() => setSide("SHORT")} className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-bold transition ${side === "SHORT" ? "bg-[#fb4d6d] text-white shadow-[0_8px_24px_-6px_rgba(251,77,109,.6)]" : "border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"}`}><ArrowDownRight size={15} /> Short</button>
          </div>
          <div className="flex gap-1 px-3">
            {(["Market", "Limit", "Stop", "TWAP"] as const).map((o) => (
              <button key={o} onClick={() => setOtype(o)} className={`flex-1 rounded-lg border px-1 py-1.5 font-mono2 text-[10px] font-semibold transition ${otype === o ? "tab-active border" : "border-white/[0.07] text-slate-500 hover:text-white"}`}>{o}</button>
            ))}
          </div>
          <div className="space-y-3 p-3">
            <div className="rounded-xl border border-white/[0.08] bg-black/30 p-3">
              <div className="flex items-center justify-between font-mono2 text-[11px]"><span className="text-slate-400">LEVERAGE</span><span className="rounded bg-[#FFC835]/15 px-2 py-0.5 font-bold text-[#FFC835]">{lev}x</span></div>
              <input type="range" min={1} max={market.leverageMax} value={Math.min(lev, market.leverageMax)} onChange={(e) => { setLev(+e.target.value); e.target.style.setProperty("--fill", `${(+e.target.value / market.leverageMax) * 100}%`); }} style={{ ["--fill" as never]: `${(lev / market.leverageMax) * 100}%` }} className="mt-2.5 w-full" />
              <div className="mt-1 flex justify-between font-mono2 text-[10px] text-slate-500"><span>1x</span><span>{market.leverageMax}x max</span></div>
            </div>
            <div>
              <div className="mb-1.5 flex justify-between font-mono2 text-[11px] text-slate-400"><span>MARGIN (USDC)</span><span>Avail 12,480.22</span></div>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 focus-within:border-[#00E5FF]/50">
                <input value={margin} onChange={(e) => setMargin(e.target.value.replace(/[^0-9.]/g, ""))} className="w-full bg-transparent font-mono2 text-[15px] font-bold text-white outline-none" placeholder="0.00" />
                <span className="font-mono2 text-[11px] text-slate-500">USDC</span>
                <button onClick={() => setMargin("12480")} className="rounded bg-white/10 px-1.5 py-0.5 font-mono2 text-[10px] font-bold text-[#00E5FF]">MAX</button>
              </div>
              <div className="mt-1.5 grid grid-cols-4 gap-1">
                {["25", "50", "75", "100"].map((p) => (
                  <button key={p} onClick={() => setMargin((12480 * +p / 100).toFixed(0))} className="rounded-md border border-white/[0.07] py-1 font-mono2 text-[10px] text-slate-400 hover:border-[#00E5FF]/40 hover:text-white">{p}%</button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 font-mono2 text-[11px]">
              <div className="flex justify-between"><span className="text-slate-500">Size</span><span className="text-white">{estQty.toFixed(estQty < 1 ? 5 : 3)} · ${notional.toFixed(0)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Liq. price</span><span className="text-[#FFC835]">${liq.toLocaleString(undefined, { maximumFractionDigits: 3 })}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Est. fee (5bps)</span><span className="text-slate-300">${estFee.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Slippage</span><span className="text-emerald-300">0.04 bps · hive-routed</span></div>
            </div>
            <button onClick={placeOrder} className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-bold transition ${side === "LONG" ? "bg-emerald-400 text-[#03130c] hover:brightness-110" : "bg-[#fb4d6d] text-white hover:brightness-110"}`}>
              <Wallet size={16} /> {connected ? `${side} ${market.symbol}` : "Connect & " + side}
            </button>
            <div className="flex items-center gap-1.5 font-mono2 text-[10px] text-slate-500"><Layers size={11} /> Cross-margin vault · auto-deleverage shield · TP/SL attachable</div>
          </div>

          <div className="border-t border-white/[0.06] p-3">
            <div className="mb-2 flex items-center justify-between font-mono2 text-[10px] text-slate-500"><span>ORDERBOOK · {market.symbol}</span><span className="flex items-center gap-1"><Plus size={10} />0.1%</span></div>
            <div className="space-y-[3px] font-mono2 text-[10.5px]">
              {book.asks.map((a, i) => (
                <div key={"a" + i} className="relative flex justify-between px-1.5 py-[2px]">
                  <div className="absolute inset-y-0 right-0 rounded bg-[#fb4d6d]/[0.09]" style={{ width: `${(a.sz / book.maxSz) * 100}%` }} />
                  <span className="relative text-[#ff8aa0]">{a.px.toLocaleString(undefined, { maximumFractionDigits: market.decimals > 4 ? 7 : 2 })}</span>
                  <span className="relative text-slate-400">{a.sz.toFixed(1)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between border-y border-white/[0.06] px-1.5 py-1.5 text-[12px] font-bold text-white">{fmtPrice(market)} <span className="flex items-center gap-1 text-[10px] font-medium text-slate-500"><Minus size={10} /> spread 0.8bps</span></div>
              {book.bids.map((b, i) => (
                <div key={"b" + i} className="relative flex justify-between px-1.5 py-[2px]">
                  <div className="absolute inset-y-0 right-0 rounded bg-emerald-400/[0.09]" style={{ width: `${(b.sz / book.maxSz) * 100}%` }} />
                  <span className="relative text-emerald-300">{b.px.toLocaleString(undefined, { maximumFractionDigits: market.decimals > 4 ? 7 : 2 })}</span>
                  <span className="relative text-slate-400">{b.sz.toFixed(1)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1 font-mono2 text-[10.5px]">
              {trades.slice(0, 5).map((t) => (
                <div key={t.id} className="flex justify-between text-slate-400"><span className={t.side === "B" ? "text-emerald-300" : "text-[#ff8aa0]"}>{t.px.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span><span>{t.sz.toFixed(3)}</span><span className="text-slate-600">{t.t}</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/[0.07] bg-black/40 px-4 py-2 font-mono2 text-[10.5px] text-slate-500">
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-blink" /> Waggle routed in 11.4ms · 60/60 quorum</span>
        <span className="hidden sm:inline">Insurance fund $2.4M</span>
        <span className="hidden md:inline">Open interest ${market.oi ? fmtCompact(market.oi) + "M" : "—"}</span>
        <span className="ml-auto text-[#00E5FF]">View on Solscan ↗</span>
      </div>
    </div>
  );
}

export { Spark };
