import React, { useEffect, useState } from "react";
import { fetchTopCoins } from "../api/coinApi";

const Favorites = () => {
  const [coins, setCoins] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    setFavorites(storedFavorites);

    fetchTopCoins().then((data) => {
      setCoins(data.filter((coin) => storedFavorites.includes(coin.id)));
    });
  }, []);

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter((fav) => fav !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
    setCoins((prev) =>
      prev.filter((coin) => coin.id !== id)
    );
  };

  return (
    <section className="favorites-container">
      <h2>Favoriten</h2>

      {coins.length === 0 ? (
        <p>Keine Favoriten gespeichert.</p>
      ) : (
        <ul className="favorites-list">
          {coins.map((coin) => (
            <li key={coin.id} className="favorite-item">
              <span>
                {coin.name} ($
                {Number(coin.price_usd).toLocaleString()})
              </span>
              <button
                className="remove-favorite-btn"
                onClick={() =>
                  removeFavorite(coin.id)
                }
              >
                ✖
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Favorites;
