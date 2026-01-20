import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchTopCoins } from "../api/coinApi";

const CoinDetail = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);

  useEffect(() => {
    fetchTopCoins().then((data) =>
      setCoin(data.find((c) => c.id === id))
    );
  }, [id]);

  if (!coin) return <p>Lade Coin...</p>;

  const handleFavorite = () => {
    const favorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );
    if (!favorites.includes(coin.id)) favorites.push(coin.id);
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
    alert(`${coin.name} wurde zu Favoriten hinzugefügt!`);
  };

  return (
    <section className="coin-detail-container">
      <h2>
        {coin.name} ({coin.symbol})
      </h2>
      <p className="dashboard-subtitle">
        Detaillierte Marktinformationen und Performance.
      </p>

      <div className="dashboard-content">
        <div className="chart-box">
          <h3>
            Overview
            <span className="box-meta">aktueller Status</span>
          </h3>
          <p>Preis: {coin.price_usd} USD</p>
          <p>Rank: {coin.rank}</p>
          <p>24h Änderung: {coin.percent_change_24h}%</p>
          <p>Marktkapitalisierung: {coin.market_cap_usd} USD</p>
          <button className="favorite-btn" onClick={handleFavorite}>
            Favorisieren
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoinDetail;
