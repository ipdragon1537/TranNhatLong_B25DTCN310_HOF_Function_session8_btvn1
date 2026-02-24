function reportTopPerformers(minPerformance, players) {
  const filtered = players
    .map(function (player) {
      const parts = player.split(" - ");
      const name = parts[0];
      const goals = Number(parts[2]);
      const assists = Number(parts[3]);
      const performance = goals + assists;
      return { name, performance };
    })
    .filter(function (playerObj) {
      return playerObj.performance >= minPerformance;
    });
  filtered.forEach(function (playerObj) {
    console.log(playerObj.name + ": " + playerObj.performance);
  });
  const totalPerformance = filtered.reduce(function (sum, playerObj) {
    return sum + playerObj.performance;
  }, 0);
  console.log("Tổng hiệu suất: " + totalPerformance);
  return totalPerformance;
}
const players = [
  "Messi - Forward - 30 - 10",
  "Ronaldo - Forward - 28 - 12",
  "Neymar - Forward - 20 - 18",
  "De Bruyne - Midfielder - 15 - 18",
  "Kante - Midfielder - 5 - 3",
  "Van Dijk - Defender - 3 - 5",
  "Alisson - Goalkeeper - 0 - 1",
];

reportTopPerformers(30, players);
reportTopPerformers(20, players);
reportTopPerformers(50, players);
