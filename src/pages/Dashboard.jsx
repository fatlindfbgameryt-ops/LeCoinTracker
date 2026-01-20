import React, { useEffect, useState } from "react";
import { fetchTopCoins, deleteCoin } from "../api/coinApi";
import AddCoinForm from "../components/AddCoinForm";
import EditCoinForm from "../components/EditCoinForm";
import SearchBar from "../components/SearchBar";
import { Line } from "react-chartjs-2";
import { Link } from "react-router-dom";
import "chart.js/auto";

const Dashboard = ({ searchTerm, setSearchTerm }) => {
  const [coins, setCoins] = useState([]);
  const [editingCoin, setEditingCoin] = useState(null);

  // Coins laden
  useEffect(() => {
    fetchTopCoins().then(setCoins);
  }, []);

  // Callback nach AddCoinForm
  const addCoinToState = (coin) => setCoins((prev) => [...prev, coin]);

  // Callback nach EditCoinForm
  const handleUpdateCoin = (updatedCoin) => {
    setCoins((prev) => prev.map(c => (c.id === updatedCoin.id ? updatedCoin : c)));
    setEditingCoin(null);
  };

  // Callback zum Löschen
  const handleDeleteCoin = async (id) => {
    await deleteCoin(id);
    setCoins(prev => prev.filter(c => c.id !== id));
  };

  // Filter + Sort
  const filteredCoins = coins
      .filter((coin) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            coin.name.toLowerCase().includes(searchLower) ||
            coin.symbol.toLowerCase().includes(searchLower)
        );
      })
      .sort((a, b) => Number(a.rank) - Number(b.rank))
      .slice(0, 20);

  // Farben für Chart
  const getColor = (index) => `hsl(${(index * 137.5) % 360}, 70%, 50%)`;

  // Chart-Daten
  const chartData = {
    labels: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun"],
    datasets: filteredCoins.map((coin, index) => ({
      label: coin.name,
      data: [
        Number(coin.price_usd) || 0,
        (Number(coin.price_usd) || 0) * 1.02,
        (Number(coin.price_usd) || 0) * 0.98,
        (Number(coin.price_usd) || 0) * 1.05,
        (Number(coin.price_usd) || 0) * 1.01,
        (Number(coin.price_usd) || 0) * 1.03,
      ],
      borderColor: getColor(index),
      backgroundColor: getColor(index),
      tension: 0.3,
      pointRadius: 3,
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { boxWidth: 10, font: { size: 10 }, color: "#fff" },
      },
    },
    scales: {
      y: {
        type: "logarithmic",
        grid: { color: "rgba(255,255,255,0.1)" },
        ticks: { color: "#fff" },
        title: { display: true, text: "Preis in USD", color: "#fff" },
      },
      x: {
        grid: { color: "rgba(255,255,255,0.1)" },
        ticks: { color: "#fff" },
      },
    },
  };

  return (
      <section className="dashboard-container">
        <h2>Dashboard – Top 20 Kryptowährungen Januar–Juni</h2>
        <p className="dashboard-subtitle">
          Live-Überblick mit simulierten Preisverläufen und Rangliste.
        </p>

        {/* Suche */}
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Admin Add Form */}
        <AddCoinForm onCoinAdded={addCoinToState} />

        <div className="dashboard-content">
          {/* Chart */}
          <div className="chart-box">
            <h3>
              Marktperformance <span className="box-meta">logarithmische Skala</span>
            </h3>
            {filteredCoins.length > 0 ? (
                <Line data={chartData} options={options} />
            ) : (
                <p>Loading Chart...</p>
            )}
          </div>

          {/* Rangliste */}
          <div className="ranking-box">
            <h3>
              Rangliste <span className="box-meta">Top 20 Coins</span>
            </h3>
            <ul>
              {filteredCoins.map((coin) => (
                  <li key={coin.id}>
                    <Link to={`/coin/${coin.id}`} className="coin-link">
                      <span className="ranking-symbol">#{coin.rank}</span>
                      <span>{coin.name}</span>
                      <span>${Number(coin.price_usd).toLocaleString()}</span>
                    </Link>

                    {/* Edit + Delete Buttons */}
                    <button onClick={() => setEditingCoin(coin)} className="btn-edit">✏️ Bearbeiten</button>
                    <button onClick={() => handleDeleteCoin(coin.id)} className="btn-delete">🗑️ Löschen</button>

                    {/* Edit Form Inline */}
                    {editingCoin?.id === coin.id && (
                        <EditCoinForm
                            coin={editingCoin}
                            onUpdate={handleUpdateCoin}
                            onCancel={() => setEditingCoin(null)}
                        />
                    )}
                  </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
  );
};

export default Dashboard;
