let playerName = 'Mario';
let currentLives = 3;
const level1Coins = 25;
const level2Coins = 30;
const level3Coins = 45;

const totalCoins = level1Coins + level2Coins + level3Coins;
const averageCoinsPerLevel = totalCoins / 3;
console.log(`Total coins collected by ${playerName}: ${totalCoins}`);
console.log(`Average coins per level for ${playerName}: ${averageCoinsPerLevel}`);
