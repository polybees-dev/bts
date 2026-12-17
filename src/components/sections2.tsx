import { useState } from "react";
import { Radar, Route, ShieldCheck, BadgeCheck, Heart, Repeat2, Copy, Check, ChevronDown, ArrowRight, ArrowUpRight, Star, Quote, Lock, Fingerprint, Boxes, Smartphone, Globe2, Send, Trophy, CircleDollarSign, ScanSearch } from "lucide-react";
import type { Market } from "../lib/data";
import { LEADERBOARD, FEED, FAQS, fmtPrice, fmtCompact } from "../lib/data";
import { Reveal, SectionHead, CountUp, CopyBtn } from "./chrome";
import { Spark } from "./terminal";

/* ============ SWARM INTEL ============ */
export function SwarmIntel() {
  const agents = [
    { ic: Radar, n: "SCOUT", c: "#00E5FF", d: "Scans Jupiter + hive book + CLOB depth 400ms. Flags vacuum, funding flips, xStock drift.", m: "84 venues · 0.4bps slip" },
    { ic: Route, n: "ROUTER", c: "#FFC835", d: "Waggle gossip splits orders across venues. 12ms consensus, MEV-shielded, sandwich-proof.", m: "p50 12ms · p99 41ms" },
    { ic: ShieldCheck, n: "GUARD", c: "#34d399", d: "Enforces 214 risk rules, auto SL, ADL shield, funding guard. Blocks yours truly from doom.", m: "0 criticals · 214 rules" },
    { ic: Boxes, n: "SETTLER", c: "#8A9BFF", d: "Confirms on Solana in 400ms, streams Pyth attestations, mints verifiable fill receipts.", m: "$0.0004 · 400ms final" },
  ];
  return (
    <section id="agents" className="relative z-10 mx-auto max-w-[1400px] scroll-mt-24 px-4 pt-24 lg:px-8">
      <SectionHead kicker="04 — EVERY FILL ROUTED BY THE HIVE" title={<>Four specialists.<br /><span className="gradient-text">Zero slippage excuses.</span></>} sub="Describe the trade. The colony scouts liquidity, routes, guards risk and settles — gossiping over Waggle Protocol while you sip nectar." />
      <div className="mt-10 grid gap-3 lg:grid-cols-4">
        {agents.map((a, i) => (
          <Reveal key={a.n} delay={i * 80}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070c18]/90 p-5">
              <div className="absolute left-0 top-0 h-full w-[3px]" style={{ background: a.c }} />
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border" style={{ borderColor: `${a.c}44`, background: `${a.c}12`, color: a.c }}><a.ic size={19} /></span>
                <span className="font-mono2 text-[10px] text-slate-500">AGENT_0{i + 1}</span>
              </div>
              <div className="font-display mt-3 text-[16px] font-bold tracking-wide text-white">◈ {a.n}</div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{a.d}</p>
              <div className="mt-3 rounded-lg border border-white/[0.07] bg-black/40 px-2.5 py-1.5 font-mono2 text-[10.5px]" style={{ color: a.c }}>{a.m}</div>
              {i < 3 && <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 font-mono2 text-[#00E5FF] lg:block">→</div>}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={150}>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-white/[0.07] bg-black/30 px-6 py-3.5 font-mono2 text-[11.5px] text-slate-400">
          <span><span className="text-white font-bold">SWARM STATUS: OPERATIONAL</span> · 60/60 quorum · block 21,408,112</span>
          <span className="ml-auto flex items-center gap-4"><span>arXiv:2604.01117 · 89 cites</span><span className="text-[#00E5FF]">Read the Waggle paper ↗</span></span>
        </div>
      </Reveal>
    </section>
  );
}

/* ============ STOCKS ============ */
export function Stocks({ markets, onTrade }: { markets: Market[]; onTrade: (id: string) => void }) {
  const stocks = markets.filter((m) => m.type === "stock");
  const [open, setOpen] = useState(true);
  return (
    <section id="stocks" className="relative z-10 mx-auto max-w-[1400px] scroll-mt-24 px-4 pt-24 lg:px-8">
      <SectionHead kicker="05 — WALL ST ON SOLANA RAILS" title={<>Tokenized stocks, <span className="gradient-amber-cyan">trading at 2am.</span></>} sub="NVDA earnings at midnight? Gold spiking on Sunday? xStocks never sleep — backed 1:1, redeemable, perpable up to 10x." />
      <Reveal delay={100}>
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#070c18]/90">
          <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.07] p-4">
            <span className="flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono2 text-[11px] font-bold text-emerald-300"><span className={`h-2 w-2 rounded-full ${open ? "bg-emerald-400 animate-blink" : "bg-[#fb4d6d]"}`} /> {open ? "US EXTENDED HOURS · LIVE" : "MARKET PAUSED · CRYPTO NEVER SLEEPS"}</span>
            <button onClick={() => setOpen(!open)} className="font-mono2 text-[11px] text-slate-400 underline-offset-4 hover:text-white hover:underline">simulate {open ? "close" : "open"}</button>
            <span className="ml-auto font-mono2 text-[11px] text-slate-500">xStocks by Backed · Chainlink CCIP attestations</span>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
            {stocks.map((m) => {
              const up = m.change24h >= 0;
              return (
                <div key={m.id} className="card-hover rounded-2xl border border-white/[0.08] bg-black/30 p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl font-display text-[16px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${m.color}, #0b1220 170%)`, border: "1px solid rgba(255,255,255,.15)" }}>{m.icon}</span>
                      <div><div className="font-display text-[16px] font-bold text-white">{m.symbol}</div><div className="text-[12px] text-slate-500">{m.name}</div></div>
                    </div>
                    <span className={`rounded-md px-2 py-1 font-mono2 text-[11px] font-bold ${up ? "bg-emerald-400/12 text-emerald-300" : "bg-[#fb4d6d]/12 text-[#ff8aa0]"}`}>{up ? "+" : ""}{m.change24h.toFixed(2)}%</span>
                  </div>
                  <div className="mt-3 flex items-end justify-between">
                    <div className="font-mono2 text-[24px] font-bold text-white">{fmtPrice(m)}</div>
                    <Spark data={m.spark} w={110} h={36} up={up} />
                  </div>
                  <div className="mt-2 flex justify-between font-mono2 text-[10.5px] text-slate-500"><span>H ${m.high24h.toLocaleString()} · L ${m.low24h.toLocaleString()}</span><span>Vol ${fmtCompact(m.volume24h)}M</span></div>
                  <div className="mt-3.5 flex gap-2">
                    <button onClick={() => onTrade(m.id)} className="flex-1 rounded-xl bg-emerald-400 py-2 text-[13px] font-bold text-[#03130c] transition hover:brightness-110">Long 10x</button>
                    <button onClick={() => onTrade(m.id)} className="flex-1 rounded-xl bg-[#fb4d6d]/90 py-2 text-[13px] font-bold text-white transition hover:brightness-110">Short</button>
                    <button onClick={() => onTrade(m.id)} className="rounded-xl border border-white/12 px-3.5 py-2 text-[13px] font-semibold text-white hover:border-[#00E5FF]/50">Spot</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ============ SECURITY ============ */
export function Security() {
  return (
    <section className="relative z-10 mx-auto max-w-[1400px] px-4 pt-24 lg:px-8">
      <SectionHead kicker="06 — SELF-CUSTODY, PROVEN ONCHAIN" title={<>Your keys. Your vault.<br /><span className="gradient-text">Our math.</span></>} sub="Spot executes from your wallet. Perps sit in your PDA vault. Agents get scoped, non-withdrawing keys — verified by HiveShield, viewable by anyone." />
      <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1fr_1fr]">
        <Reveal>
          <div className="h-full rounded-2xl border border-white/[0.08] bg-[#070c18]/90 p-6">
            <div className="flex items-center gap-2 font-mono2 text-[11px] tracking-[0.18em] text-[#00E5FF]"><Fingerprint size={14} /> SIWS SESSION FLOW</div>
            <div className="mt-4 space-y-0">
              {[["You sign once", "Ed25519 · 7-day session", "#00E5FF"], ["Vault PDA spawned", "Your USDC, your program", "#FFC835"], ["Agents get scoped keys", "Trade-only · no withdraw", "#8A9BFF"], ["Every fill receipted", "Solscan-verifiable", "#34d399"]].map(([t, d, c], i) => (
                <div key={t} className="relative flex gap-3 pb-5 last:pb-0">
                  {i < 3 && <div className="absolute left-[13px] top-7 h-full w-px bg-white/10" />}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono2 text-[11px] font-bold" style={{ borderColor: `${c}55`, color: c as string, background: `${c}11` }}>{i + 1}</span>
                  <div><div className="text-[13.5px] font-bold text-white">{t}</div><div className="font-mono2 text-[11px] text-slate-500">{d}</div></div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-3 text-[12px] text-emerald-200"><Lock size={14} /> Link 3 wallets · one margin · per-wallet kill-switch</div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#070c18]/90 p-6">
            <div className="flex items-center gap-2 font-mono2 text-[11px] tracking-[0.18em] text-[#FFC835]"><ScanSearch size={14} /> CONTRIBUTION HIVE · 2,847 COMMITS/YR</div>
            <div className="mt-4 grid flex-1 grid-cols-[repeat(26,1fr)] content-center gap-[3px]">
              {Array.from({ length: 26 * 9 }).map((_, i) => {
                const v = Math.sin(i * 1.7) * 0.5 + Math.random();
                const bg = v > 1.1 ? "#FFC835" : v > 0.6 ? "#00E5FF" : v > 0.1 ? "rgba(0,229,255,.28)" : "rgba(255,255,255,.06)";
                return <span key={i} className="aspect-square rounded-[2px]" style={{ background: bg, opacity: 0.9 }} />;
              })}
            </div>
            <div className="mt-3 flex justify-between font-mono2 text-[10px] text-slate-500"><span>Less</span><span>32 audited contracts · 0 criticals</span><span>More</span></div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[["$4.2M", "NCTR TVL"], ["$0.003", "GAS/CLAIM"], ["2.1M", "STAKED"]].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-white/[0.07] bg-black/30 p-2.5"><div className="font-mono2 text-[14px] font-bold text-white">{v}</div><div className="font-mono2 text-[9px] text-slate-500">{l}</div></div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={180}>
          <div className="flex h-full flex-col gap-3">
            {[["NCTR PRICE", "$4.17", "+18.2%", "#34d399"], ["OPEN INTEREST", "$118.4M", "61% longs", "#00E5FF"], ["INSURANCE FUND", "$2.4M", "audited live", "#FFC835"]].map(([l, v, s, c]) => (
              <div key={l} className="flex-1 rounded-2xl border border-white/[0.08] bg-[#070c18]/90 p-5">
                <div className="font-mono2 text-[10px] tracking-[0.18em] text-slate-500">{l}</div>
                <div className="mt-1 flex items-baseline gap-2"><span className="font-display text-[26px] font-bold text-white">{v}</span><span className="font-mono2 text-[11px] font-bold" style={{ color: c as string }}>{s}</span></div>
                <div className="mt-2 h-1.5 rounded-full bg-white/[0.07]"><div className="h-full w-2/3 rounded-full" style={{ background: c as string }} /></div>
              </div>
            ))}
            <div className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 font-mono2 text-[11px] text-slate-400"><CircleDollarSign size={15} className="text-[#00E5FF]" /> swarm-agent.eth · 0xSw4rm…Bees42 · Base + Solana</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ FEED + LEADERBOARD ============ */
export function FeedBoard({ onCopy }: { onCopy: () => void }) {
  const [liked, setLiked] = useState<Set<number>>(new Set([0]));
  return (
    <section id="feed" className="relative z-10 mx-auto max-w-[1400px] scroll-mt-24 px-4 pt-24 lg:px-8">
      <SectionHead kicker="07 — PROOF, NOT PROMISES" title={<>Verified fills. <span className="gradient-amber-cyan">Copyable edge.</span></>} sub="Every post is backed by an onchain position. No screenshots, no LARP — hover any badge to inspect the fill receipt on Solscan." />
      <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-3">
          {FEED.map((p, i) => (
            <Reveal key={p.user} delay={i * 70}>
              <div className="rounded-2xl border border-white/[0.08] bg-[#070c18]/90 p-5 transition hover:border-[#00E5FF]/25">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full font-mono2 text-[11px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${["#00E5FF", "#FFC835", "#34d399", "#8A9BFF"][i % 4]}, #0b1220)` }}>{p.user.slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0 flex-1"><div className="flex items-center gap-1.5 text-[13.5px] font-bold text-white">{p.user} <BadgeCheck size={14} className="text-[#00E5FF]" /><span className="font-mono2 text-[10px] font-medium text-slate-500">· {p.time} ago</span></div>
                    <div className="mt-0.5 inline-flex items-center gap-1.5 rounded-md border border-emerald-400/25 bg-emerald-400/[0.08] px-2 py-0.5 font-mono2 text-[10.5px] font-bold text-emerald-300"><ShieldCheck size={11} /> {p.verified}</div></div>
                  <span className="rounded-lg bg-white/[0.06] px-2.5 py-1 font-mono2 text-[10px] font-bold text-[#FFC835]">{p.tag}</span>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-300">{p.text}</p>
                <div className="mt-3.5 flex items-center gap-4 border-t border-white/[0.06] pt-3 text-[12px] text-slate-400">
                  <button onClick={() => setLiked((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; })} className="flex items-center gap-1.5 hover:text-white"><Heart size={15} className={liked.has(i) ? "fill-[#fb4d6d] text-[#fb4d6d]" : ""} /> {p.likes + (liked.has(i) ? 1 : 0)}</button>
                  <span className="flex items-center gap-1.5"><Repeat2 size={15} /> {p.copies} copies</span>
                  <span className="ml-auto font-mono2 font-bold text-emerald-300">{p.pnl}</span>
                  <button onClick={onCopy} className="rounded-lg bg-[#00E5FF] px-3.5 py-1.5 text-[12px] font-bold text-[#031018] transition hover:brightness-110">Copy trade</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={140}>
          <div className="h-fit overflow-hidden rounded-2xl border border-[#FFC835]/20 bg-[#070c18]/95 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 border-b border-white/[0.07] bg-gradient-to-r from-[#FFC835]/[0.08] to-transparent p-4">
              <Trophy size={17} className="text-[#FFC835]" />
              <div><div className="font-display text-[15px] font-bold text-white">Season 7 Leaderboard</div><div className="font-mono2 text-[10.5px] text-slate-500">ends in 4d 11h · $250K nectar pool</div></div>
              <span className="ml-auto rounded-full bg-[#FFC835]/15 px-2.5 py-1 font-mono2 text-[10px] font-bold text-[#FFC835]">LIVE</span>
            </div>
            <div>
              {LEADERBOARD.map((r) => (
                <div key={r.rank} className="flex items-center gap-3 border-b border-white/[0.05] px-4 py-3 transition hover:bg-white/[0.02]">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono2 text-[12px] font-bold ${r.rank <= 3 ? "bg-gradient-to-br from-[#FFC835] to-[#f59e0b] text-[#1a0e00]" : "bg-white/[0.06] text-slate-300"}`}>{r.rank}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full font-mono2 text-[10px] font-bold text-white" style={{ background: "linear-gradient(135deg,#0d1528,#1a2740)", border: "1px solid rgba(255,255,255,.12)" }}>{r.avatar}</span>
                  <div className="min-w-0 flex-1"><div className="truncate text-[13px] font-bold text-white">{r.trader}</div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-emerald-400" style={{ width: `${r.winRate}%` }} /></div></div>
                  <div className="text-right"><div className="font-mono2 text-[13px] font-bold text-emerald-300">+${r.pnl.toLocaleString()}</div><div className="font-mono2 text-[10px] text-slate-500">{r.winRate}% WR · {r.badge}</div></div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2 p-4 text-center">
              {[["12.6K", "STARS"], ["3.4K", "FORKS"], ["412d", "STREAK"]].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-white/[0.07] bg-black/30 p-2.5"><div className="font-display text-[15px] font-bold text-white">{v}</div><div className="font-mono2 text-[9px] text-slate-500">{l}</div></div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ DEVELOPERS ============ */
const SNIPPETS: Record<string, string> = {
  TypeScript: `import { BitSwarm } from "@bitswarm/sdk";

const hive = new BitSwarm({ vault: "7F3K...Waggle" });

// Scout liquidity, TWAP 2 SOL over 10m
const quote = await hive.quote({ market: "SOL-PERP", side: "long", sizeUsd: 5000 });
console.log("waggle route:", quote.route, quote.slippageBps + "bps");

const order = await hive.twap({
  market: "SOL-PERP",
  slices: 40, intervalMs: 15_000,
  leverage: 10, stopLossPct: 2.5,
});
// receipts are Solscan-verifiable
console.log("filled:", order.avgPrice, order.receipt);`,
  Python: `from bitswarm import Hive

hive = Hive(vault="7F3K...Waggle", limit_usd=10_000)

plan = hive.scout("NVDAx", catalysts=["earnings", "funding_flip"])
print(plan.edge, plan.quorum)  # 0.83, 60/60

fill = hive.execute(plan, leverage=5, dry_run=False)
print(f"LONG {fill.qty} NVDAx @ {fill.avg} | {fill.url}")`,
  "cURL": `curl https://bitswarm.xyz/api/mcp \\
  -H "Authorization: Bearer $HIVE_KEY" \\
  -H "X-Session-Scope: trade-only" \\
  -d '{
    "tool": "place_twap",
    "market": "BTC-PERP",
    "side": "short",
    "sizeUsd": 20000,
    "slices": 60,
    "maxLeverage": 8,
    "limits": { "notional": 25000, "markets": ["BTC-PERP","SOL-PERP"] }
  }'
# -> { "avgPrice": 97402.1, "slippageBps": 0.4, "receipt": "solscan.io/tx/..." }`,
};

export function Developers() {
  const [tab, setTab] = useState<keyof typeof SNIPPETS>("TypeScript");
  const [copied, setCopied] = useState(false);
  return (
    <section className="relative z-10 mx-auto max-w-[1400px] px-4 pt-24 lg:px-8">
      <SectionHead kicker="08 — AGENTS WELCOME. RUGS IMPOSSIBLE." title={<>Give your agent <span className="gradient-text">a terminal,</span> not your keys.</>} sub="Streamable HTTP MCP at /api/mcp with per-session notional, leverage and market limits. Zero withdrawal tools — enforced in the program, not promised in docs." />
      <div className="mt-10 grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#04070f]/95">
            <div className="flex items-center gap-2 border-b border-white/[0.07] p-3">
              <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#fb4d6d]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FFC835]" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
              <div className="ml-2 flex gap-1">
                {(Object.keys(SNIPPETS) as (keyof typeof SNIPPETS)[]).map((t) => (
                  <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-3 py-1.5 font-mono2 text-[11px] font-bold transition ${tab === t ? "bg-[#00E5FF]/15 text-[#00E5FF]" : "text-slate-500 hover:text-white"}`}>{t}</button>
                ))}
              </div>
              <button onClick={() => { navigator.clipboard?.writeText(SNIPPETS[tab]); setCopied(true); setTimeout(() => setCopied(false), 1400); }} className="ml-auto flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono2 text-[11px] text-slate-300 hover:text-white">{copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}{copied ? "Copied" : "Copy"}</button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono2 text-[12px] leading-relaxed text-slate-300"><code>{SNIPPETS[tab]}</code></pre>
            <div className="flex flex-wrap gap-2 border-t border-white/[0.07] bg-black/30 p-3.5 font-mono2 text-[10.5px]">
              {["quote", "place_twap", "place_stop", "start_dca", "get_receipt"].map((t) => (
                <span key={t} className="rounded-md border border-[#00E5FF]/20 bg-[#00E5FF]/[0.07] px-2 py-1 text-[#00E5FF]">◇ {t}</span>
              ))}
              <span className="rounded-md border border-[#fb4d6d]/25 bg-[#fb4d6d]/[0.07] px-2 py-1 text-[#ff8aa0]">⌀ withdraw · ⌀ transfer</span>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-col gap-4">
          <Reveal delay={100}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#070c18]/90 p-5">
              <div className="flex items-center justify-between"><span className="font-mono2 text-[11px] tracking-[0.18em] text-slate-400">MCP ENDPOINT</span><CopyBtn text="https://bitswarm.xyz/api/mcp" /></div>
              <div className="mt-2 rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 font-mono2 text-[12.5px] text-[#00E5FF]">https://bitswarm.xyz/api/mcp</div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono2">
                {[["99.98%", "UPTIME"], ["1,284", "PIPELINES"], ["41s", "MTTR"]].map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-white/[0.03] p-2.5"><div className="text-[14px] font-bold text-white">{v}</div><div className="text-[9px] text-slate-500">{l}</div></div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={170}>
            <div className="rounded-2xl border border-[#8A9BFF]/25 bg-gradient-to-b from-[#8A9BFF]/[0.09] to-transparent p-5">
              <div className="flex items-center gap-2 text-[14px] font-bold text-white"><Smartphone size={16} className="text-[#8A9BFF]" /> Blink any market anywhere</div>
              <div className="mt-3 rounded-xl border border-white/10 bg-black/50 p-3.5">
                <div className="flex items-center gap-2.5"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00E5FF] to-[#0284c7] font-bold text-[#031018]">S</span><div className="text-[12.5px] font-bold text-white">Long SOL-PERP 10x with $250?</div></div>
                <div className="mt-2.5 grid grid-cols-2 gap-2"><span className="rounded-lg bg-emerald-400 py-1.5 text-center text-[12px] font-bold text-[#03130c]">Approve</span><span className="rounded-lg border border-white/15 py-1.5 text-center text-[12px] font-semibold text-slate-300">Inspect</span></div>
              </div>
              <div className="mt-2 font-mono2 text-[10.5px] text-slate-500">/actions.json · X · Discord · Farcaster — fills settle to your vault</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============ ROADMAP ============ */
export function Roadmap() {
  const items = [
    { q: "Q4 2026 · SHIPPED ✓", t: "HiveMatch v4.2 + xStocks", d: "12ms waggle fills, 180+ markets, TWAP nets, Nectar points live. $284M routed in first epoch.", c: "#34d399", done: true },
    { q: "Q1 2027 · IN PROGRESS", t: "Swarm Mobile + Voice Queen", d: "One-tap perps, Siri-style voice TWAPs, FaceID vault unlock. 2 collab slots open for auditors.", c: "#FFC835", done: false },
    { q: "Q2 2027 · NEXT", t: "Cross-Chain Foraging (CCIP)", d: "One margin across Solana, Base & Arbitrum. NCTR becomes omnichain via Chainlink.", c: "#00E5FF", done: false },
    { q: "Q4 2027 · MOONSHOT", t: "The Open Hive — 1M TPS Grid", d: "Permissionless matching grid. Anyone stakes NCTR, anyone earns. Paper already drafted.", c: "#8A9BFF", done: false },
  ];
  return (
    <section className="relative z-10 mx-auto max-w-[1400px] px-4 pt-24 lg:px-8">
      <SectionHead kicker="09 — FLIGHT PATH" title={<>Where the swarm <span className="gradient-text">flies next.</span></>} />
      <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {items.map((r, i) => (
          <Reveal key={r.t} delay={i * 80}>
            <div className="relative h-full rounded-2xl border border-white/[0.08] bg-[#070c18]/90 p-5">
              <div className="font-mono2 text-[10.5px] font-bold tracking-wider" style={{ color: r.c }}>{r.q}</div>
              <div className="font-display mt-2 text-[16px] font-bold text-white">{r.t}</div>
              <p className="mt-1.5 text-[13px] text-slate-400">{r.d}</p>
              <div className="mt-4 h-1 rounded-full bg-white/10"><div className="h-full rounded-full" style={{ width: r.done ? "100%" : `${25 + i * 18}%`, background: r.c }} /></div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={150}>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[
            ["MK", "Maya K.", "CTO, RelayFi · 640+ teams", "We replaced 3 internal tools with one BitSwarm vault. It TWAP'd $2M over a weekend — 0.4 bps slippage."],
            ["DO", "Dr. D. Osei", "Distributed Systems, ETH Zürich", "The Waggle paper is the first consensus work I actually enjoyed implementing. 12ms is real — we measured 11.4ms."],
            ["LC", "Leo C.", "Vault curator, NectarFi", "My forager earned 214 NCTR auditing our own fills. The swarm literally paid for itself."],
          ].map(([a, n, r, q]) => (
            <div key={n} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className="fill-[#FFC835] text-[#FFC835]" />)}</div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-300"><Quote size={13} className="mr-1 inline text-[#00E5FF]" />{q}</p>
              <div className="mt-3 flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#00E5FF] to-[#0b3b5e] font-mono2 text-[11px] font-bold text-white">{a}</span><div><div className="text-[13px] font-bold text-white">{n}</div><div className="text-[11px] text-slate-500">{r}</div></div></div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ============ FAQ ============ */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative z-10 mx-auto max-w-[900px] px-4 pt-24 lg:px-8">
      <SectionHead kicker="10 — HIVE KNOWLEDGE" title={<>Questions? <span className="gradient-text">Ask the colony.</span></>} />
      <div className="mt-8 space-y-2.5">
        {FAQS.map((f, i) => {
          const is = open === i;
          return (
            <Reveal key={f.q} delay={i * 50}>
              <div className={`overflow-hidden rounded-2xl border transition ${is ? "border-[#00E5FF]/30 bg-[#00E5FF]/[0.04]" : "border-white/[0.08] bg-white/[0.02]"}`}>
                <button onClick={() => setOpen(is ? -1 : i)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
                  <span className={`font-mono2 text-[11px] font-bold ${is ? "text-[#00E5FF]" : "text-slate-500"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-[14.5px] font-bold text-white">{f.q}</span>
                  <ChevronDown size={17} className={`shrink-0 transition ${is ? "rotate-180 text-[#00E5FF]" : "text-slate-500"}`} />
                </button>
                {is && <p className="px-5 pb-5 pl-[52px] text-[13.5px] leading-relaxed text-slate-400">{f.a}</p>}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ============ CTA ============ */
export function Cta({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [pos] = useState(2848);
  const valid = email.includes("@");
  return (
    <section className="relative z-10 mx-auto max-w-[1400px] px-4 pt-24 lg:px-8">
      <Reveal>
        <div className="noise relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#0b1a2e] via-[#070c18] to-[#04060c] p-8 text-center sm:p-12">
          <div className="hex-bg absolute inset-0 opacity-60" />
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />
          <div className="absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-[#00E5FF]/15 blur-[90px]" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFC835]/30 bg-[#FFC835]/10 px-4 py-1.5 font-mono2 text-[11px] font-bold tracking-[0.18em] text-[#FFC835]">◇ GENESIS QUEUE · 2,847 AHEAD OF YOU? SKIP IT</div>
            <h2 className="font-display mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-[44px]">Claim your wings.<br /><span className="gradient-amber-cyan">Trade at 0 bps.</span></h2>
            <p className="mx-auto mt-3 max-w-xl text-[14px] text-slate-400">Genesis foragers get 0-fee trial volume, 3x nectar boost, the HIVE badge and a vote on the next 20 listings. Slots open weekly.</p>
            <div className="mx-auto mt-7 grid max-w-2xl gap-2.5 sm:grid-cols-[1fr_200px]">
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@hive.sol" className="rounded-xl border border-white/12 bg-black/50 px-4 py-3.5 text-[14px] text-white outline-none placeholder:text-slate-600 focus:border-[#00E5FF]/60" />
              <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="INVITE CODE?" className="rounded-xl border border-dashed border-[#FFC835]/40 bg-[#FFC835]/[0.05] px-4 py-3.5 font-mono2 text-[13px] font-bold text-[#FFC835] outline-none placeholder:text-[#FFC835]/40" />
            </div>
            <button onClick={() => valid && onDone()} className={`mx-auto mt-3 flex max-w-2xl items-center justify-center gap-2 rounded-xl py-3.5 text-[15px] font-bold transition ${valid ? "btn-hive w-full" : "w-full cursor-not-allowed border border-white/10 bg-white/[0.04] text-slate-500"}`}>
              {valid ? <>Join position #{pos.toLocaleString()} <ArrowRight size={17} /></> : "Enter email to join the queue"}
            </button>
            <div className="mx-auto mt-4 flex max-w-2xl items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#00E5FF] via-[#8A9BFF] to-[#FFC835]" /></div>
              <span className="font-mono2 text-[11px] text-slate-400">78% of epoch filled</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 font-mono2 text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5"><Check size={12} className="text-emerald-400" /> No deposit needed</span>
              <span className="flex items-center gap-1.5"><Check size={12} className="text-emerald-400" /> Self-custodial always</span>
              <span className="flex items-center gap-1.5"><Check size={12} className="text-emerald-400" /> Skip with invite code</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ============ FOOTER ============ */
export function Footer({ solPrice }: { solPrice: number }) {
  const cols: [string, string[]][] = [
    ["Trade", ["Perpetuals 80+", "Spot & Limit", "Tokenized Stocks", "TWAP & DCA", "Copy Trading"]],
    ["Earn", ["Fee Tiers", "Referrals 20%", "Nectar Points", "Leaderboards", "Genesis Pass"]],
    ["Build", ["MCP /api/mcp", "TypeScript SDK", "Python Hive", "Blinks Actions", "Waggle Paper"]],
    ["Hive", ["Audits", "Status", "Docs", "Brand", "Contact"]],
  ];
  return (
    <footer className="relative z-10 mt-20 border-t border-white/[0.07] bg-[#04060c]/90 backdrop-blur">
      <div className="mx-auto max-w-[1400px] px-4 py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 font-display text-[18px] font-bold text-[#00E5FF]">B</span>
              <div><div className="font-display text-[18px] font-bold text-white">BIT<span className="text-[#00E5FF]">SWARM</span></div><div className="font-mono2 text-[9px] tracking-[0.28em] text-[#FFC835]">HIVE TERMINAL</div></div>
            </div>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-slate-500">Self-custodial Solana terminal for perps, spot & tokenized stocks — orchestrated by swarm executors. Built by Swarm Developer · polybees-dev.</p>
            <div className="mt-4 flex items-center gap-2 font-mono2 text-[11px]">
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-blink" /> ALL SYSTEMS NOMINAL</span>
              <span className="rounded-full border border-white/10 px-3 py-1.5 text-slate-400">SOL ${solPrice.toFixed(2)}</span>
            </div>
            <div className="mt-4 flex gap-2">
              {[Globe2, Send, Smartphone].map((I, i) => (
                <span key={i} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-[#00E5FF]/40 hover:text-white"><I size={16} /></span>
              ))}
              <span className="flex h-9 items-center gap-1.5 rounded-xl border border-[#FFC835]/25 bg-[#FFC835]/[0.07] px-3 font-mono2 text-[11px] font-bold text-[#FFC835]"><Star size={13} /> 12.6k stars <ArrowUpRight size={13} /></span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {cols.map(([h, ls]) => (
              <div key={h}><div className="font-mono2 text-[10px] tracking-[0.22em] text-slate-500">{h.toUpperCase()}</div><div className="mt-3 space-y-2">{ls.map((l) => <div key={l} className="cursor-pointer text-[13px] text-slate-400 transition hover:text-white">{l}</div>)}</div></div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-white/[0.06] pt-5 font-mono2 text-[10.5px] leading-relaxed text-slate-600">
          © 2026 BitSwarm Hive · bitswarm.xyz · Trading crypto perps, spot and tokenized equities involves substantial risk of loss. Nothing here is financial advice. USDC cross-margin vaults are non-custodial programs audited by HiveShield — inspect before you sign. xStocks track underlying prices and may halt with Nasdaq hours; crypto legs trade 24/7.
        </div>
      </div>
    </footer>
  );
}

export function TerminalIntro() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-20 lg:px-8">
      <SectionHead kicker="LIVE SWARM LAB — DON'T READ. RELEASE." title={<>Click a market.<br /><span className="gradient-text">Place a forager order.</span></>} sub="Fully simulated hive below — real candlesticks, live orderbook, cross-margin math. Connect any wallet to paper-trade the swarm." />
      <div className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-2 font-mono2 text-[11px]">
        {[["12ms", "waggle fill"], ["50x", "max leverage"], ["0 bps", "diamond"], ["7-day", "SIWS session"]].map(([v, l]) => (
          <span key={l} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-slate-300"><span className="font-bold text-[#00E5FF]">{v}</span> {l}</span>
        ))}
      </div>
    </div>
  );
}

export { CountUp };
