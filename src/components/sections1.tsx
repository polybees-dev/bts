import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, CandlestickChart, Layers, LineChart, Bot, Zap, ShieldCheck, Search, Star, Flame, Trophy, ChevronRight, Wallet, Sparkles, Timer, Banknote, Percent } from "lucide-react";
import type { Market } from "../lib/data";
import { FEE_TIERS, fmtPrice, fmtCompact, fmtUSD } from "../lib/data";
import { Reveal, SectionHead, CountUp, StatusPill, Stat } from "./chrome";
import { Spark } from "./terminal";

/* ================= HERO ================= */
export function Hero({ markets, onLaunch, onExplore }: { markets: Market[]; onLaunch: () => void; onExplore: () => void }) {
  const sol = markets.find((m) => m.id === "sol-perp")!;
  const btc = markets.find((m) => m.id === "btc-perp")!;
  return (
    <section id="top" className="relative z-10 mx-auto max-w-[1400px] px-4 pt-10 lg:px-8 lg:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <Reveal>
            <StatusPill />
          </Reveal>
          <Reveal delay={90}>
            <h1 className="font-display mt-5 text-[42px] font-bold leading-[0.98] tracking-tight sm:text-[60px] lg:text-[72px]">
              <span className="text-white">One Terminal.</span><br />
              <span className="gradient-text">Perps, Spot</span><br />
              <span className="text-white">& <span className="gradient-amber-cyan">& Stocks</span> on Solana.</span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-slate-400 sm:text-[16px]">
              Self-custodial hive for <span className="text-white font-semibold">80+ USDC cross-margin perps up to 50x</span>,{" "}
              <span className="text-white font-semibold">100+ spot & tokenized stocks</span>, Stop / TWAP / DCA automation, verified feed and{" "}
              <span className="text-[#FFC835] font-semibold">5 → 0 bps fees</span> — every fill waggle-routed in 12ms by the swarm.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={onLaunch} className="btn-hive flex items-center gap-2 rounded-2xl px-6 py-3.5 text-[15px] font-bold">
                <Zap size={17} /> Launch Terminal <ArrowRight size={17} />
              </button>
              <button onClick={onExplore} className="flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition hover:border-[#FFC835]/50 hover:bg-[#FFC835]/10">
                <Flame size={17} className="text-[#FFC835]" /> Explore 180+ markets
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono2 text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-emerald-400" /> Audited by HiveShield · 0 criticals</span>
              <span className="flex items-center gap-1.5"><Wallet size={13} className="text-[#00E5FF]" /> Self-custodial · SIWS 7-day sessions</span>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-8 grid max-w-[600px] grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 backdrop-blur"><div className="font-display text-[20px] font-bold text-white"><CountUp to={284.6} decimals={1} prefix="$" suffix="M" /></div><div className="font-mono2 text-[10px] tracking-wider text-slate-400">24H VOLUME</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 backdrop-blur"><div className="font-display text-[20px] font-bold text-white"><CountUp to={180} suffix="+" /></div><div className="font-mono2 text-[10px] tracking-wider text-slate-400">LIVE MARKETS</div></div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 backdrop-blur"><div className="font-display text-[20px] font-bold text-[#00E5FF]"><CountUp to={11.4} decimals={1} suffix="ms" /></div><div className="font-mono2 text-[10px] tracking-wider text-slate-400">MEDIAN FILL</div></div>
              <div className="rounded-2xl border border-[#FFC835]/25 bg-[#FFC835]/[0.06] p-3.5 backdrop-blur"><div className="font-display text-[20px] font-bold text-[#FFC835]"><CountUp to={0} suffix=" bps" /></div><div className="font-mono2 text-[10px] tracking-wider text-[#FFC835]/80">DIAMOND FEES</div></div>
            </div>
          </Reveal>
        </div>

        {/* hero order ticket card */}
        <Reveal delay={200} className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[28px] bg-[radial-gradient(500px_300px_at_50%_20%,rgba(0,229,255,.14),transparent),radial-gradient(400px_260px_at_80%_80%,rgba(255,200,53,.1),transparent)] blur-2xl" />
          <div className="glass glow-cyan relative overflow-hidden rounded-3xl border border-white/10">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />
            <div className="absolute inset-x-0 top-0 h-10 overflow-hidden opacity-60"><div className="animate-scan h-full w-1/3 bg-gradient-to-r from-transparent via-[#00E5FF]/25 to-transparent" /></div>
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono2 text-[11px] text-slate-400"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-blink" /> HIVE EXECUTION · LIVE</div>
              <div className="font-mono2 text-[11px] text-[#FFC835]">◇ 60/60 quorum</div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 p-5">
              {[
                { m: sol, tag: `50x · FUND ${(sol.funding! * 100).toFixed(3)}%` },
                { m: btc, tag: `50x · OI $${fmtCompact(btc.oi!)}M` },
                { m: markets.find((x) => x.id === "nvda-x")!, tag: "10x · 24/5 xSTOCK" },
                { m: markets.find((x) => x.id === "hype-perp")!, tag: "20x · TRENDING" },
              ].map(({ m, tag }) => {
                const up = m.change24h >= 0;
                return (
                  <div key={m.id} className="card-hover rounded-2xl border border-white/[0.08] bg-black/30 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-[13px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${m.color}, #0b1220 170%)`, border: "1px solid rgba(255,255,255,.14)" }}>{m.icon}</span>
                      <span className={`font-mono2 text-[11px] font-bold ${up ? "text-emerald-300" : "text-[#ff8aa0]"}`}>{up ? "▲" : "▼"} {Math.abs(m.change24h).toFixed(2)}%</span>
                    </div>
                    <div className="mt-2 font-display text-[13px] font-bold text-white">{m.symbol}</div>
                    <div className="font-mono2 text-[15px] font-bold text-white">{fmtPrice(m)}</div>
                    <div className="mt-2"><Spark data={m.spark} w={120} h={30} up={up} /></div>
                    <div className="mt-2 font-mono2 text-[9.5px] tracking-wide text-slate-500">{tag}</div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-3 border-t border-white/[0.07] bg-black/30 px-5 py-3.5">
              <div className="flex -space-x-2">
                {["HQ", "7F", "WA", "SD"].map((a, i) => (
                  <span key={a} className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#070c18] font-mono2 text-[9px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${["#00E5FF", "#FFC835", "#8A9BFF", "#34d399"][i]}, #0b1220)` }}>{a}</span>
                ))}
              </div>
              <div className="font-mono2 text-[11px] text-slate-400"><span className="text-white font-bold">2,847</span> foragers filled this epoch · <span className="text-emerald-300">$1.2M rebates paid</span></div>
            </div>
          </div>
          {/* floating chips */}
          <div className="animate-floaty absolute -left-4 top-16 hidden rounded-2xl border border-emerald-400/25 bg-[#04120c]/90 px-3.5 py-2.5 backdrop-blur xl:block">
            <div className="font-mono2 text-[10px] text-emerald-300">LONG SOL-PERP 25x</div>
            <div className="font-mono2 text-[13px] font-bold text-white">+$12,480.22 (+84%)</div>
          </div>
          <div className="animate-floaty absolute -right-3 bottom-24 hidden rounded-2xl border border-[#FFC835]/25 bg-[#140e02]/90 px-3.5 py-2.5 backdrop-blur xl:block" style={{ animationDelay: "1.4s" }}>
            <div className="font-mono2 text-[10px] text-[#FFC835]">TWAP FILLED · 400 slices</div>
            <div className="font-mono2 text-[13px] font-bold text-white">0.4 bps slippage</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= TRUST STRIP ================= */
export function TrustStrip() {
  const items = ["SOLANA", "JUPITER", "PYTH", "USDC", "PHANTOM", "BACKPACK", "CHAINLINK", "HELIUS"];
  return (
    <section className="relative z-10 mx-auto mt-12 max-w-[1400px] px-4 lg:px-8">
      <Reveal>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-white/[0.07] bg-black/30 px-6 py-4 backdrop-blur">
          <span className="font-mono2 text-[10px] tracking-[0.22em] text-slate-500">SETTLED ON · ORACLED BY · AUDITED FOR</span>
          {items.map((t) => (
            <span key={t} className="font-display text-[13px] font-bold tracking-[0.12em] text-slate-400 transition hover:text-white">{t}</span>
          ))}
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono2 text-[10px] font-bold text-emerald-300"><BadgeCheck size={12} /> HIVESHIELD ✓</span>
        </div>
      </Reveal>
    </section>
  );
}

/* ================= FEATURES ================= */
const FEATURES = [
  { icon: CandlestickChart, c: "#00E5FF", t: "80+ USDC Cross-Margin Perps", d: "Crypto, xStocks, indices, gold & FX in one margin vault. Market, Limit, Stop, TWAP & Post-Only with 50x power and 12ms hive routing.", tag: "UP TO 50x", foot: "Funding every 1h · $2.4M insurance fund" },
  { icon: Layers, c: "#8A9BFF", t: "100+ Spot, Limit & DCA", d: "Trending & verified SPL / Token-2022 swaps, trigger limit orders and recurring DCA that execute straight from your wallet — never custodied.", tag: "WALLET-NATIVE", foot: "Any SPL mint · audit checks inline" },
  { icon: LineChart, c: "#76B900", t: "Tokenized Stocks 24/5", d: "NVDAx, AAPLx, TSLAx, SPYx & GOLDx tracking Nasdaq to the tick. Trade earnings after-hours with perps or spot — no broker, no borders.", tag: "xSTOCKS", foot: "Backed 1:1 · redeemable · 10x perps" },
  { icon: Timer, c: "#FFC835", t: "Stop Nets, TWAP & Sentinels", d: "Slice 1,000-lot orders into ghost TWAPs. Sentinel agents retry, reroute and recruit liquidity on their own. MTTR 41 seconds.", tag: "AUTO-PILOT", foot: "1,284 self-healing pipelines live" },
  { icon: ShieldCheck, c: "#34d399", t: "Self-Custodial by Construction", d: "Perps live in your own USDC vault. 7-day SIWS sessions, multi-wallet linking, per-session agent limits. We physically cannot rug.", tag: "0 CUSTODY", foot: "32 audits · 0 criticals · $0.0004 fees" },
  { icon: Bot, c: "#E6DAFE", t: "MCP Agents + Blinks", d: "Non-withdrawing MCP server lets your Claude / agent quote, TWAP and DCA inside guardrails. Blink any market into X, Discord or Farcaster.", tag: "/api/mcp", foot: "Zero withdrawal tools · scoped keys" },
];

export function Features() {
  return (
    <section className="relative z-10 mx-auto max-w-[1400px] px-4 pt-24 lg:px-8">
      <SectionHead kicker="01 — WHY TEAMS SWITCH TO THE HIVE" title={<>Built for colonies,<br /><span className="gradient-text">not casinos.</span></>} sub="Hallucinated to the max, engineered to the core — every claim below ships with matching engine receipts, benchmarks and onchain proof." />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.t} delay={i * 70}>
            <div className="card-hover group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-transparent p-6">
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl transition group-hover:opacity-100" style={{ background: `${f.c}22`, opacity: 0.5 }} />
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border" style={{ borderColor: `${f.c}44`, background: `${f.c}14`, color: f.c }}><f.icon size={20} /></span>
                <span className="rounded-md px-2 py-1 font-mono2 text-[10px] font-bold tracking-wider" style={{ background: `${f.c}14`, color: f.c, border: `1px solid ${f.c}33` }}>{f.tag}</span>
              </div>
              <h3 className="font-display mt-4 text-[18px] font-bold text-white">{f.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{f.d}</p>
              <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono2 text-[11px] text-slate-500">{f.foot}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= MARKETS TABLE ================= */
export function MarketsTable({ markets, onTrade }: { markets: Market[]; onTrade: (id: string) => void }) {
  const [tab, setTab] = useState<"all" | Market["type"]>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"vol" | "chg">("vol");
  const [stars, setStars] = useState<Set<string>>(new Set(["sol-perp", "nvda-x"]));
  const rows = useMemo(() => {
    let r = markets.filter((m) => (tab === "all" ? true : m.type === tab));
    if (q) r = r.filter((m) => (m.symbol + m.name).toLowerCase().includes(q.toLowerCase()));
    r = [...r].sort((a, b) => (sort === "vol" ? b.volume24h - a.volume24h : Math.abs(b.change24h) - Math.abs(a.change24h)));
    return r;
  }, [markets, tab, q, sort]);
  const toggleStar = (id: string) => setStars((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  return (
    <section id="markets" className="relative z-10 mx-auto max-w-[1400px] scroll-mt-24 px-4 pt-24 lg:px-8">
      <SectionHead kicker="02 — EVERY MARKET. ONE MARGIN." title={<>180+ markets. <span className="gradient-amber-cyan">Zero hopping.</span></>} sub="Cross-margin across crypto perps, spot and tokenized equities. One USDC vault, one session, every venue the swarm can reach." />
      <Reveal delay={120}>
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#070c18]/90 backdrop-blur">
          <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.07] p-3.5">
            <div className="flex gap-1.5">
              {(["all", "perp", "spot", "stock"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`rounded-lg border px-3.5 py-1.5 font-mono2 text-[11px] font-bold uppercase tracking-wider transition ${tab === t ? "tab-active border" : "border-white/10 text-slate-400 hover:text-white"}`}>
                  {t === "all" ? `All ${markets.length}` : t === "perp" ? "Perps 80+" : t === "spot" ? "Spot 100+" : "Stocks 24/5"}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-1.5">
                <Search size={13} className="text-slate-500" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search SOL, NVDAx, BONK…" className="w-44 bg-transparent text-[12px] text-white outline-none placeholder:text-slate-600 sm:w-56" />
              </div>
              <button onClick={() => setSort(sort === "vol" ? "chg" : "vol")} className="hidden rounded-lg border border-white/10 px-3 py-1.5 font-mono2 text-[11px] text-slate-300 hover:text-white sm:block">
                Sort: {sort === "vol" ? "Volume ↓" : "Movers ↓"}
              </button>
            </div>
          </div>
          <div className="hidden grid-cols-[44px_1.6fr_1fr_.8fr_1fr_1fr_.9fr] gap-2 border-b border-white/[0.06] px-4 py-2.5 font-mono2 text-[10px] tracking-[0.14em] text-slate-500 lg:grid">
            <span></span><span>MARKET</span><span>LAST PRICE</span><span>24H</span><span className="text-right">24H VOLUME</span><span className="text-right">SPARK · OI</span><span className="text-right">ACTION</span>
          </div>
          <div className="max-h-[480px] overflow-y-auto">
            {rows.map((m) => {
              const up = m.change24h >= 0;
              const starred = stars.has(m.id);
              return (
                <div key={m.id} className="grid grid-cols-[1.6fr_1fr_.9fr] items-center gap-2 border-b border-white/[0.04] px-4 py-3 transition hover:bg-[#00E5FF]/[0.04] lg:grid-cols-[44px_1.6fr_1fr_.8fr_1fr_1fr_.9fr]">
                  <button onClick={() => toggleStar(m.id)} className="hidden lg:block"><Star size={15} className={starred ? "fill-[#FFC835] text-[#FFC835]" : "text-slate-600 hover:text-slate-300"} /></button>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-[13px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${m.color}, #0b1220 170%)`, border: "1px solid rgba(255,255,255,.14)" }}>{m.icon}</span>
                    <div className="min-w-0"><div className="truncate text-[13px] font-bold text-white">{m.symbol}</div><div className="truncate text-[11px] text-slate-500">{m.name}</div></div>
                    {m.type === "stock" && <span className="hidden rounded bg-[#76B900]/15 px-1.5 py-0.5 font-mono2 text-[9px] font-bold text-[#a3e635] sm:inline">24/5</span>}
                    {m.leverageMax > 1 && m.type === "perp" && <span className="hidden rounded bg-[#00E5FF]/10 px-1.5 py-0.5 font-mono2 text-[9px] font-bold text-[#00E5FF] sm:inline">{m.leverageMax}x</span>}
                  </div>
                  <div className="font-mono2 text-[13px] font-bold text-white">{fmtPrice(m)}</div>
                  <div className={`font-mono2 text-[12px] font-semibold ${up ? "text-emerald-300" : "text-[#ff8aa0]"}`}>{up ? "+" : ""}{m.change24h.toFixed(2)}%</div>
                  <div className="hidden text-right font-mono2 text-[12px] text-slate-300 lg:block">${fmtCompact(m.volume24h)}M</div>
                  <div className="hidden items-center justify-end gap-2 lg:flex"><Spark data={m.spark} up={up} /><span className="font-mono2 text-[10px] text-slate-500">{m.oi ? `$${fmtCompact(m.oi)}M` : "—"}</span></div>
                  <div className="flex justify-end"><button onClick={() => onTrade(m.id)} className="group flex items-center gap-1 rounded-lg border border-[#00E5FF]/25 bg-[#00E5FF]/10 px-3 py-1.5 text-[12px] font-bold text-[#00E5FF] transition hover:bg-[#00E5FF] hover:text-[#031018]">Trade <ChevronRight size={13} /></button></div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2 bg-black/30 px-4 py-3 font-mono2 text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-blink" /> Streaming Pyth + Jupiter quotes · refresh 400ms</span>
            <span className="ml-auto">Showing {rows.length} of 180+ · <span className="text-[#FFC835]">Genesis voters pick next 20 listings →</span></span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ================= FEE TIERS ================= */
export function FeeTiers({ onClaim }: { onClaim: () => void }) {
  const [vol, setVol] = useState(820000);
  const tierIdx = FEE_TIERS.reduce((acc, t, i) => (vol >= t.minVolume ? i : acc), 0);
  const tier = FEE_TIERS[tierIdx];
  const next = FEE_TIERS[tierIdx + 1];
  const progress = next ? Math.min(100, (vol / next.minVolume) * 100) : 100;
  const monthlyFees = (vol * tier.perpFee) / 10000;
  const savedVsBronze = (vol * 5) / 10000 - monthlyFees;
  return (
    <section id="fees" className="relative z-10 mx-auto max-w-[1400px] scroll-mt-24 px-4 pt-24 lg:px-8">
      <SectionHead kicker="03 — FEES THAT EVAPORATE" title={<>From 5 bps to <span className="gradient-amber-cyan">0 bps.</span></>} sub="Volume tiers that actually respect foragers. Diamond traders pay zero perps, zero swaps — and earn 3x nectar points on everything." />
      <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_380px]">
        <Reveal>
          <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-[#070c18]/90 p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="font-mono2 text-[11px] tracking-[0.18em] text-slate-400">YOUR 30D VOLUME</div>
                <div className="font-display mt-1 text-[34px] font-bold text-white">{fmtUSD(vol, 0)}</div>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border px-4 py-2.5" style={{ borderColor: `${tier.color}55`, background: `${tier.color}11` }}>
                <Trophy size={18} style={{ color: tier.color }} />
                <div><div className="font-display text-[15px] font-bold" style={{ color: tier.color }}>{tier.name.toUpperCase()} TIER</div><div className="font-mono2 text-[10px] text-slate-400">{tier.perpFee} bps perp · {tier.points}x points</div></div>
              </div>
            </div>
            <input type="range" min={0} max={6000000} step={10000} value={vol} onChange={(e) => { setVol(+e.target.value); e.target.style.setProperty("--fill", `${(+e.target.value / 6000000) * 100}%`); }} style={{ ["--fill" as never]: `${(vol / 6000000) * 100}%` }} className="mt-5 w-full" />
            <div className="mt-1 flex justify-between font-mono2 text-[10px] text-slate-500"><span>$0</span><span>$1.5M Plat</span><span>$5M ◇ Diamond</span></div>
            {next && <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 font-mono2 text-[12px] text-slate-300"><span className="text-[#FFC835] font-bold">{fmtUSD(next.minVolume - vol, 0)}</span> more to <span className="font-bold" style={{ color: next.color }}>{next.name}</span> → save <span className="text-emerald-300 font-bold">${((vol * tier.perpFee) / 10000 - (vol * next.perpFee) / 10000).toFixed(0)}/mo</span><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#FFC835] transition-all" style={{ width: `${progress}%` }} /></div></div>}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/[0.08] bg-black/30 p-3.5"><div className="flex items-center gap-1.5 font-mono2 text-[10px] text-slate-500"><Percent size={11} /> EST. FEES</div><div className="font-mono2 mt-1 text-[17px] font-bold text-white">${monthlyFees.toFixed(0)}<span className="text-[11px] text-slate-500">/mo</span></div></div>
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-3.5"><div className="flex items-center gap-1.5 font-mono2 text-[10px] text-emerald-300"><Banknote size={11} /> YOU SAVE</div><div className="font-mono2 mt-1 text-[17px] font-bold text-emerald-300">${savedVsBronze.toFixed(0)}<span className="text-[11px]">/mo</span></div></div>
              <div className="rounded-xl border border-[#FFC835]/20 bg-[#FFC835]/[0.06] p-3.5"><div className="flex items-center gap-1.5 font-mono2 text-[10px] text-[#FFC835]"><Sparkles size={11} /> POINTS</div><div className="font-mono2 mt-1 text-[17px] font-bold text-[#FFC835]">{(vol / 1000 * tier.points / 100).toFixed(1)}K<span className="text-[11px]"> {tier.points}x</span></div></div>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-1.5">
              {FEE_TIERS.map((t, i) => (
                <div key={t.name} className={`rounded-xl border p-2.5 text-center transition ${i === tierIdx ? "border-white/30 bg-white/[0.06]" : i < tierIdx ? "border-emerald-400/20 opacity-80" : "border-white/[0.07] opacity-60"}`}>
                  <div className="font-mono2 text-[10px] font-bold" style={{ color: t.color }}>{t.name.toUpperCase()}</div>
                  <div className="font-mono2 mt-0.5 text-[12px] font-bold text-white">{t.perpFee}bps</div>
                  <div className="font-mono2 text-[9px] text-slate-500">{t.swapFee} swap</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex h-full flex-col gap-4">
            <div className="glow-amber relative overflow-hidden rounded-2xl border border-[#FFC835]/25 bg-gradient-to-b from-[#FFC835]/[0.1] to-transparent p-6">
              <div className="font-mono2 text-[11px] tracking-[0.2em] text-[#FFC835]">◇ HIVE REFERRALS</div>
              <div className="font-display mt-2 text-[26px] font-bold leading-tight text-white">20% kickback.<br />10% off for friends.</div>
              <p className="mt-2 text-[13px] text-slate-400">Settled instantly in USDC every fill. Top herald earned $48,210 last epoch.</p>
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 font-mono2 text-[12px]"><span className="truncate text-[#00E5FF]">bitswarm.xyz/r/WAGGLE-7F3K</span><button className="ml-auto rounded-md bg-white/10 px-2 py-1 text-[11px] font-bold text-white hover:bg-white/20">Copy</button></div>
              <button onClick={onClaim} className="btn-nectar mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-bold">Claim herald link <ArrowRight size={16} /></button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[["Maker rebates", "-0.5bps"], ["Nectar APR", "11.8%"], ["Herald paid", "$1.2M"]].map(([l, v]) => (
                <div key={l} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-center"><div className="font-mono2 text-[14px] font-bold text-white">{v}</div><div className="font-mono2 mt-0.5 text-[9.5px] text-slate-500">{l}</div></div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { n: "01", t: "Connect wallet", d: "Phantom, Backpack or Solflare. One SIWS signature opens a 7-day waggle session — no passwords, no deposits to us.", ic: Wallet },
    { n: "02", t: "Fund USDC vault", d: "Your own cross-margin vault on Solana. Spot trades never leave your wallet; perps collateral stays in your PDA.", ic: Banknote },
    { n: "03", t: "Trade everything", d: "Perps, spot, xStocks, TWAPs and DCA from one ticket. Scouts route to Jupiter + internal hive book for best fill.", ic: CandlestickChart },
  ];
  return (
    <section className="relative z-10 mx-auto max-w-[1400px] px-4 pt-20 lg:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 90}>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
              <div className="font-display text-[42px] font-bold text-white/[0.07]">{s.n}</div>
              <s.ic size={22} className="mt-1 text-[#00E5FF]" />
              <h3 className="font-display mt-3 text-[17px] font-bold text-white">{s.t}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={150}>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 rounded-2xl border border-white/[0.07] bg-black/30 px-6 py-4">
          <Stat icon={<Zap size={16} />} value={<CountUp to={99.98} decimals={2} suffix="%" />} label="UPTIME" />
          <Stat icon={<Timer size={16} />} value="41s" label="MTTR · SELf-HEALING" />
          <Stat icon={<ShieldCheck size={16} />} value={<CountUp to={12408} />} label="AGENT SETTLEMENTS" />
          <Stat icon={<Flame size={16} />} value={<CountUp to={412} suffix=" days" />} label="INCIDENT-FREE STREAK" />
        </div>
      </Reveal>
    </section>
  );
}
