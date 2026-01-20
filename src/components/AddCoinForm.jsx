import { useState } from "react";
import { createCoin } from "../api/coinApi";

const AddCoinForm = ({ onCoinAdded }) => {
    const [form, setForm] = useState({
        name: "",
        symbol: "",
        rank: "",
        price_usd: "",
        market_cap_usd: "",
        volume24: "",
        percent_change_24h: "",
        percent_change_7d: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newCoin = {
            name: form.name,
            symbol: form.symbol.toUpperCase(),
            rank: Number(form.rank),
            price_usd: Number(form.price_usd),
            market_cap_usd: Number(form.market_cap_usd),
            volume24: Number(form.volume24),
            percent_change_24h: Number(form.percent_change_24h),
            percent_change_7d: Number(form.percent_change_7d),
        };

        const savedCoin = await createCoin(newCoin);
        onCoinAdded(savedCoin);

        setForm({
            name: "",
            symbol: "",
            rank: "",
            price_usd: "",
            market_cap_usd: "",
            volume24: "",
            percent_change_24h: "",
            percent_change_7d: "",
        });
    };

    return (
        <form className="add-coin-form" onSubmit={handleSubmit}>
            <h3 className="text-gradient">➕ Coin hinzufügen (Admin)</h3>

            <div className="form-grid">
                <div className="form-item">
                    <label className="form-label">Coin Name</label>
                    <input className="text text-coin" name="name" placeholder="Coin Name" value={form.name} onChange={handleChange} required />
                </div>

                <div className="form-item">
                    <label className="form-label">Symbol</label>
                    <input className="text text-coin" name="symbol" placeholder="BTC" value={form.symbol} onChange={handleChange} required />
                </div>

                <div className="form-item">
                    <label className="form-label">Rank</label>
                    <input className="text text-coin" type="number" name="rank" placeholder="Rank" value={form.rank} onChange={handleChange} required />
                </div>

                <div className="form-item">
                    <label className="form-label">Preis USD</label>
                    <input className="text text-highlight" type="number" step="0.01" name="price_usd" placeholder="Preis USD" value={form.price_usd} onChange={handleChange} required />
                </div>

                <div className="form-item">
                    <label className="form-label">Market Cap USD</label>
                    <input className="text text-highlight" type="number" name="market_cap_usd" placeholder="Market Cap" value={form.market_cap_usd} onChange={handleChange} />
                </div>

                <div className="form-item">
                    <label className="form-label">24h Volume</label>
                    <input className="text text-highlight" type="number" name="volume24" placeholder="Volume 24h" value={form.volume24} onChange={handleChange} />
                </div>

                <div className="form-item">
                    <label className="form-label">% Veränderung 24h</label>
                    <input className="text text-highlight" type="number" step="0.01" name="percent_change_24h" placeholder="% 24h" value={form.percent_change_24h} onChange={handleChange} />
                </div>

                <div className="form-item">
                    <label className="form-label">% Veränderung 7d</label>
                    <input className="text text-highlight" type="number" step="0.01" name="percent_change_7d" placeholder="% 7d" value={form.percent_change_7d} onChange={handleChange} />
                </div>
            </div>

            {/* Button über die ganze Breite */}
            <div className="form-item button-container">
                <button type="submit" className="btn btn-submit">Coin speichern</button>
            </div>
        </form>

    );
};

export default AddCoinForm;
