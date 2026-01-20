export const fetchTopCoins = async () => {
    const res = await fetch("http://localhost:3001/coins");
    return await res.json();
};

export const createCoin = async (coin) => {
    const res = await fetch("http://localhost:3001/coins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(coin),
    });
    return await res.json();
};

// EDIT / UPDATE Coin
export const updateCoin = async (id, coin) => {
    const res = await fetch(`http://localhost:3001/coins/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(coin),
    });
    return await res.json();
};

// DELETE Coin
export const deleteCoin = async (id) => {
    const res = await fetch(`http://localhost:3001/coins/${id}`, {
        method: "DELETE",
    });
    return await res.json();
};
