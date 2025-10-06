let prices = [250, 645, 300, 900, 50];
console.log(`Regular prices: ${prices}`);

for(let i = 0; i < prices.length; i++)
    prices[i] = prices[i] - (prices[i] * 0.1);

console.log(`Prices after 10% discount: ${prices}`);