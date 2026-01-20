import React from "react";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-input"
        placeholder="Suche nach Coins (z. B. BTC, Ethereum …)"
        aria-label="Kryptowährung suchen"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
