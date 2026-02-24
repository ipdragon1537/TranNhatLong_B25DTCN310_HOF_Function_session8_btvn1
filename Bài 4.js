function getReversedNames(players) {
  const copiedPlayers = players.slice();
  const reversedNames = copiedPlayers.reverse().map(function (player) {
    return player.split(" - ")[0];
  });
  return reversedNames;
}
const players = [
  "Messi - Forward - 30",
  "Ronaldo - Forward - 28",
  "Neymar - Forward - 20",
  "De Bruyne - Midfielder - 15",
  "Kante - Midfielder - 5",
  "Van Dijk - Defender - 3",
  "Alisson - Goalkeeper - 0",
];
console.log(getReversedNames(players));
