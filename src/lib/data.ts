export type MarketType = "perp" | "spot" | "stock";

export interface Market {
  id: string;
  symbol: string;
  name: string;
  type: MarketType;
  basePrice: number;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number; // in USD millions
  oi?: number; // open interest millions
  leverageMax: number;
  funding?: number;
  vol: number; // volatility per tick
  decimals: number;
  icon: string; // emoji-free: ticker letter(s) – we render styled badge
  spark: number[];
  color: string;
}

function sparkline(base: number, drift: number, n = 40): number[] {
  const out: number[] = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v = v * (1 + (Math.random() - 0.5 + drift) * 0.012);
    out.push(v);
  }
  return out;
}

export const INITIAL_MARKETS: Market[] = [
  { id: "sol-perp", symbol: "SOL-PERP", name: "Solana Perpetual", type: "perp", basePrice: 142.38, price: 142.38, change24h: 6.42, high24h: 145.9, low24h: 132.1, volume24h: 84.2, oi: 32.4, leverageMax: 50, funding: 0.0082, vol: 0.0032, decimals: 2, icon: "S", spark: sparkline(142, 0.02), color: "#00E5FF" },
  { id: "btc-perp", symbol: "BTC-PERP", name: "Bitcoin Perpetual", type: "perp", basePrice: 97412, price: 97412, change24h: 2.18, high24h: 99120, low24h: 94800, volume24h: 142.6, oi: 68.1, leverageMax: 50, funding: 0.01, vol: 0.0016, decimals: 0, icon: "B", spark: sparkline(97412, 0.01), color: "#F7931A" },
  { id: "eth-perp", symbol: "ETH-PERP", name: "Ethereum Perpetual", type: "perp", basePrice: 3421.5, price: 3421.5, change24h: 3.84, high24h: 3490, low24h: 3284, volume24h: 96.4, oi: 41.2, leverageMax: 50, funding: 0.006, vol: 0.0022, decimals: 1, icon: "E", spark: sparkline(3421, 0.015), color: "#8A9BFF" },
  { id: "jup-perp", symbol: "JUP-PERP", name: "Jupiter Perpetual", type: "perp", basePrice: 0.8421, price: 0.8421, change24h: 11.24, high24h: 0.89, low24h: 0.74, volume24h: 28.7, oi: 9.4, leverageMax: 25, funding: 0.021, vol: 0.005, decimals: 4, icon: "J", spark: sparkline(0.84, 0.03), color: "#C7F284" },
  { id: "bonk-perp", symbol: "BONK-PERP", name: "Bonk Perpetual", type: "perp", basePrice: 0.00002142, price: 0.00002142, change24h: -4.12, high24h: 0.0000231, low24h: 0.0000201, volume24h: 19.3, oi: 6.8, leverageMax: 25, funding: -0.004, vol: 0.006, decimals: 8, icon: "b", spark: sparkline(0.0000214, -0.02), color: "#FF9A3D" },
  { id: "wif-perp", symbol: "WIF-PERP", name: "dogwifhat Perpetual", type: "perp", basePrice: 2.184, price: 2.184, change24h: 8.91, high24h: 2.31, low24h: 1.98, volume24h: 22.1, oi: 8.2, leverageMax: 25, funding: 0.014, vol: 0.0055, decimals: 3, icon: "W", spark: sparkline(2.18, 0.025), color: "#FFD93D" },
  { id: "pyth-perp", symbol: "PYTH-PERP", name: "Pyth Perpetual", type: "perp", basePrice: 0.3124, price: 0.3124, change24h: 5.02, high24h: 0.328, low24h: 0.291, volume24h: 11.8, oi: 3.9, leverageMax: 20, funding: 0.009, vol: 0.0042, decimals: 4, icon: "P", spark: sparkline(0.312, 0.018), color: "#E6DAFE" },
  { id: "hype-perp", symbol: "HYPE-PERP", name: "Hype Perpetual", type: "perp", basePrice: 24.86, price: 24.86, change24h: 14.62, high24h: 26.1, low24h: 21.4, volume24h: 31.5, oi: 12.6, leverageMax: 20, funding: 0.028, vol: 0.0058, decimals: 2, icon: "H", spark: sparkline(24.8, 0.04), color: "#97FCE4" },
  { id: "sol-spot", symbol: "SOL / USDC", name: "Solana Spot", type: "spot", basePrice: 142.31, price: 142.31, change24h: 6.38, high24h: 145.8, low24h: 132.0, volume24h: 48.9, leverageMax: 1, vol: 0.003, decimals: 2, icon: "S", spark: sparkline(142.3, 0.02), color: "#00E5FF" },
  { id: "jup-spot", symbol: "JUP / USDC", name: "Jupiter Spot", type: "spot", basePrice: 0.8412, price: 0.8412, change24h: 11.02, high24h: 0.889, low24h: 0.739, volume24h: 14.2, leverageMax: 1, vol: 0.0048, decimals: 4, icon: "J", spark: sparkline(0.84, 0.03), color: "#C7F284" },
  { id: "bonk-spot", symbol: "BONK / USDC", name: "Bonk Spot", type: "spot", basePrice: 0.00002138, price: 0.00002138, change24h: -4.02, high24h: 0.000023, low24h: 0.00002, volume24h: 9.6, leverageMax: 1, vol: 0.0058, decimals: 8, icon: "b", spark: sparkline(0.0000213, -0.02), color: "#FF9A3D" },
  { id: "usdc-spot", symbol: "USDC / USD", name: "USD Coin", type: "spot", basePrice: 1.0, price: 1.0, change24h: 0.01, high24h: 1.001, low24h: 0.999, volume24h: 62.4, leverageMax: 1, vol: 0.0001, decimals: 4, icon: "$", spark: sparkline(1, 0), color: "#2775CA" },
  { id: "nvda-x", symbol: "NVDAx", name: "Nvidia Tokenized", type: "stock", basePrice: 187.22, price: 187.22, change24h: 3.42, high24h: 189.4, low24h: 180.2, volume24h: 18.4, oi: 4.2, leverageMax: 10, funding: 0.002, vol: 0.002, decimals: 2, icon: "N", spark: sparkline(187, 0.012), color: "#76B900" },
  { id: "aapl-x", symbol: "AAPLx", name: "Apple Tokenized", type: "stock", basePrice: 232.44, price: 232.44, change24h: 1.24, high24h: 234.1, low24h: 229.2, volume24h: 12.8, oi: 3.1, leverageMax: 10, funding: 0.001, vol: 0.0014, decimals: 2, icon: "A", spark: sparkline(232, 0.006), color: "#E8E8ED" },
  { id: "tsla-x", symbol: "TSLAx", name: "Tesla Tokenized", type: "stock", basePrice: 248.9, price: 248.9, change24h: -1.82, high24h: 256.4, low24h: 246.1, volume24h: 16.2, oi: 5.4, leverageMax: 10, funding: -0.001, vol: 0.0026, decimals: 2, icon: "T", spark: sparkline(248, -0.008), color: "#E31937" },
  { id: "spy-x", symbol: "SPYx", name: "S&P 500 Index", type: "stock", basePrice: 594.12, price: 594.12, change24h: 0.62, high24h: 596.2, low24h: 590.4, volume24h: 9.4, oi: 2.2, leverageMax: 10, funding: 0.0005, vol: 0.0009, decimals: 2, icon: "S", spark: sparkline(594, 0.004), color: "#00E5FF" },
  { id: "gold-x", symbol: "GOLDx", name: "Gold Tokenized", type: "stock", basePrice: 2643.2, price: 2643.2, change24h: 0.84, high24h: 2651, low24h: 2620, volume24h: 7.8, oi: 1.8, leverageMax: 10, funding: 0.0004, vol: 0.0008, decimals: 1, icon: "G", spark: sparkline(2643, 0.005), color: "#FFC835" },
  { id: "eur-x", symbol: "EURx / USDC", name: "Euro FX Perpetual", type: "stock", basePrice: 1.0842, price: 1.0842, change24h: 0.18, high24h: 1.087, low24h: 1.081, volume24h: 4.2, oi: 1.1, leverageMax: 10, funding: 0.0002, vol: 0.0005, decimals: 4, icon: "€", spark: sparkline(1.084, 0.002), color: "#4F8CFF" },
];

export interface FeeTier {
  name: string;
  minVolume: number;
  perpFee: number; // bps
  swapFee: number;
  points: number;
  color: string;
  perks: string[];
}

export const FEE_TIERS: FeeTier[] = [
  { name: "Bronze", minVolume: 0, perpFee: 5, swapFee: 20, points: 1.0, color: "#CD7F32", perks: ["Cross-margin vault", "Verified feed", "Basic MCP"] },
  { name: "Silver", minVolume: 100000, perpFee: 4, swapFee: 15, points: 1.25, color: "#C0C0C0", perks: ["TWAP engine", "Priority gossip", "+25% nectar"] },
  { name: "Gold", minVolume: 500000, perpFee: 2.5, swapFee: 10, points: 1.5, color: "#FFC835", perks: ["Stop nets", "Fee rebates", "Swarm signals"] },
  { name: "Platinum", minVolume: 1500000, perpFee: 1, swapFee: 5, points: 2.0, color: "#00E5FF", perks: ["0-latency API", "Copy-vault", "Guard priority"] },
  { name: "Diamond", minVolume: 5000000, perpFee: 0, swapFee: 0, points: 3.0, color: "#E6DAFE", perks: ["0 bps forever", "Queen hotline", "Revenue share"] },
];

export const LEADERBOARD = [
  { rank: 1, trader: "forager_7.sol", pnl: 284120, winRate: 78.4, volume: 4200000, trades: 412, badge: "DIAMOND", avatar: "7F" },
  { rank: 2, trader: "waggle.alpha", pnl: 198440, winRate: 71.2, volume: 3100000, trades: 388, badge: "DIAMOND", avatar: "WA" },
  { rank: 3, trader: "hivequeen.sol", pnl: 162880, winRate: 69.8, volume: 2800000, trades: 301, badge: "PLATINUM", avatar: "HQ" },
  { rank: 4, trader: "nectar_hunter", pnl: 121300, winRate: 66.1, volume: 1900000, trades: 274, badge: "PLATINUM", avatar: "NH" },
  { rank: 5, trader: "0xSw4rm...Bees", pnl: 98410, winRate: 64.5, volume: 1600000, trades: 256, badge: "GOLD", avatar: "SB" },
  { rank: 6, trader: "scout.delta", pnl: 76220, winRate: 62.8, volume: 1200000, trades: 198, badge: "GOLD", avatar: "SD" },
  { rank: 7, trader: "pollen.pro", pnl: 54880, winRate: 60.4, volume: 980000, trades: 187, badge: "GOLD", avatar: "PP" },
  { rank: 8, trader: "comb.breaker", pnl: 41260, winRate: 58.9, volume: 740000, trades: 164, badge: "SILVER", avatar: "CB" },
];

export const FEED = [
  { user: "hivequeen.sol", verified: "+$12,480 SOL-PERP 25x Long", time: "2m", text: "Caught the Solana sweep at $132. Waggle scouts flagged liquidity vacuum + funding flip. TP1 hit, runners to $158. Position verified onchain.", likes: 284, copies: 112, pnl: "+84.2%", tag: "LONG SOL" },
  { user: "waggle.alpha", verified: "+$8,210 NVDAx 10x Long", time: "18m", text: "Earnings drift is real. Tokenized NVDA tracks Nasdaq to the tick, 24/5 with no broker. Guard agent auto-moved SL to breakeven.", likes: 192, copies: 64, pnl: "+42.8%", tag: "LONG NVDAx" },
  { user: "forager_7.sol", verified: "+$21,940 BTC-PERP hedge", time: "1h", text: "Delta-neutral hive strat: long spot SOL / short BTC-PERP into CPI. TWAP sliced 400 fills, 0.4 bps slippage. This is why cross-margin wins.", likes: 341, copies: 98, pnl: "+31.5%", tag: "HEDGE" },
  { user: "scout.delta", verified: "-$1,240 BONK-PERP Short", time: "3h", text: "Posting Ls too. Got wicked on BONK meme spike. Sentinel cut me in 41s, max loss capped at 1R. Risk engine > ego.", likes: 156, copies: 22, pnl: "-4.1%", tag: "SHORT BONK" },
];

export const FAQS = [
  { q: "What is BitSwarm?", a: "BitSwarm is a self-custodial Solana trading terminal combining 80+ USDC cross-margin perpetual futures with 100+ trending Spot tokens, trigger limit orders, Stop/TWAP orders, recurring DCA, tokenized U.S. stocks, a position-verified feed, live leaderboards and AI agent MCP tools — all routed by swarm executors for 12ms fills." },
  { q: "Does BitSwarm support both perps and spot?", a: "Yes. Trade 80+ USDC cross-margin perpetual contracts up to 50x leverage across crypto, tokenized stocks, indices, commodities and FX — alongside wallet-native spot swaps, trigger limit orders and automated DCA across 100+ trending assets and any SPL mint." },
  { q: "How do fee tiers and referrals work?", a: "Fees drop automatically across five volume tiers: Bronze ($0+, 5 bps perp / 20 bps swap, 1.0x points) through Diamond ($5M+ 30d volume, 0 bps perp / 0 bps swap, 3.0x points). Referrers earn a 20% kickback and invitees get a 10% fee discount — settled instantly in USDC." },
  { q: "Is BitSwarm self-custodial?", a: "Completely. Spot, limit and DCA execute directly from your connected wallet. Perps use your self-custodial USDC cross-margin vault secured by Wallet Standard signing, 7-day SIWS sessions and optional multi-wallet linking. We can never touch or move your funds — verified by HiveShield audits." },
  { q: "Can AI agents trade on BitSwarm safely?", a: "Yes. Our Streamable HTTP MCP server at /api/mcp enforces per-session notional, leverage and market limits with zero withdrawal or transfer tools. Agents can quote, route, TWAP and DCA — but funds never leave your vault. 1,284 agent pipelines already run with 99.98% uptime." },
  { q: "How do I get Genesis access?", a: "Join the Genesis priority queue below or redeem a private invite code. Genesis foragers get 0-fee trial volume, 3x points boost, the HIVE badge NFT and a vote on the next 20 listings. Mainnet slots open weekly — 2,847 traders joined last epoch." },
];

export const fmtUSD = (n: number, dec = 2) =>
  n >= 10000
    ? "$" + n.toLocaleString("en-US", { maximumFractionDigits: dec, minimumFractionDigits: dec })
    : "$" + n.toLocaleString("en-US", { maximumFractionDigits: dec, minimumFractionDigits: Math.min(dec, 6) });

export const fmtPrice = (m: Market) => {
  if (m.decimals === 0) return "$" + Math.round(m.price).toLocaleString();
  if (m.decimals >= 6) return "$" + m.price.toFixed(m.decimals);
  return "$" + m.price.toLocaleString("en-US", { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals });
};

export const fmtCompact = (n: number) =>
  n >= 1_000_000 ? (n / 1_000_000).toFixed(1) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : n.toFixed(0);
