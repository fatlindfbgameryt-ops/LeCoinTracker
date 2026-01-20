import fs from "fs";

const res = await fetch("https://api.coinlore.net/api/tickers/?start=0&limit=20");
const json = await res.json();

const coins = json.data.map(coin => ({
    id: Number(coin.id),
    symbol: coin.symbol,
    name: coin.name,
    rank: Number(coin.rank),
    price_usd: Number(coin.price_usd),
    percent_change_24h: Number(coin.percent_change_24h),
    percent_change_1h: Number(coin.percent_change_1h),
    percent_change_7d: Number(coin.percent_change_7d),
    market_cap_usd: Number(coin.market_cap_usd),
    volume24: Number(coin.volume24),
    csupply: Number(coin.csupply),
    msupply: coin.msupply ? Number(coin.msupply) : null
}));

fs.writeFileSync(
    "db.json",
    JSON.stringify({ coins }, null, 2)
);

console.log("db.json erstellt / aktualisiert");
