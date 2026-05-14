// create character
let characters = [
    { name: "Mario", level: 10, health: 1200},
    { name: "Luigi", level: 8, health: 800},
    { name: "Peach", level: 9, health: 900},
    { name: "Toad", level: 7, health: 700}
];

// Create power-up characters
let charactersPowerUp = characters.map(character => {
    return {
        name: character.name,
        powerUp: character.level * 2,
        health: character.health * 3
    };
});
console.log(characters);
console.log(charactersPowerUp);

// filter possible winners
let possibleWinners = characters.filter(character => character.health > 1000);
console.log(possibleWinners);

// printLeaderBoard
const players = [
    { name: "Mario", score: 1000 },
    { name: "Luigi", score: 900 },
    { name: "Peach", score: 850 },
    { name: "Toad", score: 800 },
    { name: "Phong", score: 500}
];

let playerOrder = players.sort((a, b) => b.score - a.score);

function printLeaderBoard(playerOrder) {
    playerOrder.forEach((player, index) => {
        if(index ===0){
            console.log(`🥇 ${index + 1}. ${player.name} - ${player.score} pts`);
        } else if(index === 1){
            console.log(`🥈 ${index + 1}. ${player.name} - ${player.score} pts`);
        } else if(index === 2){
            console.log(`🥉 ${index + 1}. ${player.name} - ${player.score} pts`);
        }
        else {
            console.log(`${index + 1}. ${player.name} - ${player.score} pts`);
        }
    });
}
printLeaderBoard(playerOrder);
