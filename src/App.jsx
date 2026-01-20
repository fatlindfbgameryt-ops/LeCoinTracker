import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import CoinDetail from "./pages/CoinDetail";
import Favorites from "./pages/Favorites";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Router>
      <Header />

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<About />} />
          <Route
            path="/dashboard"
            element={
              <Dashboard
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
            }
          />
          <Route path="/coin/:id" element={<CoinDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
