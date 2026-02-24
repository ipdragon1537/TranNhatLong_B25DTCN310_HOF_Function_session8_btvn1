function getUpperNames(playerNames) {
  return playerNames.map(function (Name) {
    return Name.toUpperCase();
  });
}
const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson",
];
console.log(getUpperNames(playerNames));
console.log(playerNames);
