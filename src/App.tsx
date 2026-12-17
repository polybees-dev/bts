import { useCallback, useEffect, useRef, useState } from "react";
import { HiveBackground, Ticker, Navbar, WalletModal, Toasts, useRevealRoot, type Toast } from "./components/chrome";
import Terminal from "./components/terminal";
import { Hero, TrustStrip, Features, MarketsTable, FeeTiers, HowItWorks } from "./components/sections1";
import { SwarmIntel, Stocks, Security, FeedBoard, Developers, Roadmap, Faq, Cta, Footer, TerminalIntro } from "./components/sections2";
import { INITIAL_MARKETS, type Market } from "./lib/data";

export default function App() {
  const [markets, setMarkets] = useState<Market[]>(INITIAL_MARKETS);
  const [selectedId, setSelectedId] = useState("sol-perp");
  const [connected, setConnected] = useState<string | null>(null);
  const [walletOpen, setWalletOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(1);

  useRevealRoot();

  const pushToast = useCallback((t: Omit<Toast, "id">) => {
    const id = idRef.current++;
    setToasts((p) => [...p.slice(-3), { ...t, id }]);
    setTimeout(() => setToasts((p) => p.filter((x) => x.id !== id)), 4200);
  }, []);

  // live price engine
  useEffect(() => {
    const iv = setInterval(() => {
      setMarkets((prev) =>
        prev.map((m) => {
          const shock = (Math.random() - 0.5) * 2 * m.vol;
          const price = Math.max(m.basePrice * 0.2, m.price * (1 + shock));
          const chg = m.change24h + shock * 42;
          const spark = [...m.spark.slice(-39), price];
          return { ...m, price, change24h: Math.max(-28, Math.min(38, chg)), spark, volume24h: m.volume24h * (1 + Math.random() * 0.002), high24h: Math.max(m.high24h, price), low24h: Math.min(m.low24h, price) };
        })
      );
    }, 900);
    return () => clearInterval(iv);
  }, []);

  const solPrice = markets.find((m) => m.id === "sol-perp")?.price ?? 142;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const handleTrade = (id: string) => {
    setSelectedId(id);
    scrollTo("terminal");
    const m = markets.find((x) => x.id === id);
    if (m) pushToast({ title: `${m.symbol} loaded`, sub: `Hive routing live · ${m.leverageMax}x cross available`, side: "INFO" });
  };

  const handlePick = (w: string) => {
    const addr = "7F3K" + Math.random().toString(36).slice(2, 6).toUpperCase() + "…Waggle";
    setConnected(addr);
    setWalletOpen(false);
    pushToast({ title: `${w} connected`, sub: `${addr} · 7-day SIWS session opened`, side: "INFO" });
  };

  return (
    <div className="relative min-h-screen bg-[#05070d] text-slate-200">
      <HiveBackground />
      <div className="relative z-10">
        <Ticker markets={markets} />
      </div>
      <Navbar solPrice={solPrice} connected={connected} onConnect={() => (connected ? pushToast({ title: "Vault synced", sub: "12,480.22 USDC cross-margin available", side: "INFO" }) : setWalletOpen(true))} onLaunch={() => scrollTo("terminal")} />

      <main className="relative">
        <Hero markets={markets} onLaunch={() => scrollTo("terminal")} onExplore={() => scrollTo("markets")} />
        <TrustStrip />

        <TerminalIntro />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 pt-6 lg:px-8">
          <Terminal markets={markets} selectedId={selectedId} setSelectedId={setSelectedId} pushToast={pushToast} connected={connected} onConnect={() => setWalletOpen(true)} />
        </div>

        <HowItWorks />
        <Features />
        <MarketsTable markets={markets} onTrade={handleTrade} />
        <FeeTiers onClaim={() => { navigator.clipboard?.writeText("https://bitswarm.xyz/r/WAGGLE-7F3K"); pushToast({ title: "Herald link copied", sub: "20% kickback armed · 10% off for your colony", side: "INFO" }); }} />
        <SwarmIntel />
        <Stocks markets={markets} onTrade={handleTrade} />
        <Security />
        <FeedBoard onCopy={() => pushToast({ title: "Copy queued", sub: "Mirror sizing armed · Guard will cap at 1R risk", side: "INFO" })} />
        <Developers />
        <Roadmap />
        <Faq />
        <Cta onDone={() => pushToast({ title: "Welcome to the queue", sub: "Genesis wings reserved · check email for waggle dance", side: "INFO" })} />
      </main>

      <Footer solPrice={solPrice} />
      <WalletModal open={walletOpen} onClose={() => setWalletOpen(false)} onPick={handlePick} />
      <Toasts toasts={toasts} />
    </div>
  );
}
