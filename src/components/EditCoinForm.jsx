import { useState } from "react";
import { updateCoin } from "../api/coinApi";

const EditCoinForm = ({ coin, onUpdate, onCancel }) => {
    const [form, setForm] = useState({
        name: coin.name,
        symbol: coin.symbol,
        rank: coin.rank,
        price_usd: coin.price_usd,
        market_cap_usd: coin.market_cap_usd,
        volume24: coin.volume24,
        percent_change_24h: coin.percent_change_24h,
        percent_change_7d: coin.percent_change_7d,
    });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const updated = await updateCoin(coin.id, {
            ...form,
            rank: Number(form.rank),
            price_usd: Number(form.price_usd),
            market_cap_usd: Number(form.market_cap_usd),
            volume24: Number(form.volume24),
            percent_change_24h: Number(form.percent_change_24h),
            percent_change_7d: Number(form.percent_change_7d),
        });
        onUpdate(updated);
    };

    return (
        <form onSubmit={handleSubmit} className="edit-coin-form">
            <h4 className="text-gradient">✏️ Coin bearbeiten: {coin.name}</h4>

            <div>
                <label className="form-label">Coin Name</label>
                <input className="text text-coin" name="name" value={form.name} onChange={handleChange} required />

                <label className="form-label">Symbol</label>
                <input className="text text-coin" name="symbol" value={form.symbol} onChange={handleChange} required />

                <label className="form-label">Rank</label>
                <input className="text text-coin" type="number" name="rank" value={form.rank} onChange={handleChange} required />

                <label className="form-label">Preis USD</label>
                <input className="text text-highlight" type="number" step="0.01" name="price_usd" value={form.price_usd} onChange={handleChange} required />

                <label className="form-label">Market Cap USD</label>
                <input className="text text-highlight" type="number" name="market_cap_usd" value={form.market_cap_usd} onChange={handleChange} />

                <label className="form-label">24h Volume</label>
                <input className="text text-highlight" type="number" name="volume24" value={form.volume24} onChange={handleChange} />

                <label className="form-label">% Veränderung 24h</label>
                <input className="text text-highlight" type="number" step="0.01" name="percent_change_24h" value={form.percent_change_24h} onChange={handleChange} />

                <label className="form-label">% Veränderung 7d</label>
                <input className="text text-highlight" type="number" step="0.01" name="percent_change_7d" value={form.percent_change_7d} onChange={handleChange} />
            </div>

            <div className="form-buttons" style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button type="submit" className="btn btn-edit">Speichern</button>
                <button type="button" onClick={onCancel} className="btn btn-delete">Abbrechen</button>
            </div>
        </form>
    );
};

export default EditCoinForm;
