const players = [
  "Ronaldo - Forward - 30 - 10 - 38",
  "Messi - Forward - 28 - 20 - 35",
  "Mbappe - Forward - 15 - 15 - 31",
  "Modric - Midfielder - 8 - 25 - 35",
  "Ramos - Defender - 5 - 3 - 33",
  "Neuer - Goalkeeper - 0 - 1 - 30",
];

const minGoals = 5;

function reportByPosition(players) {
  const positionOrder = ["Forward", "Midfielder", "Defender", "Goalkeeper"];

  const grouped = players
    .map((p) => {
      const [name, position, goals, assists, matches] = p.split(" - ");
      return {
        name,
        position,
        goals: +goals,
        assists: +assists,
        matches: +matches,
      };
    })
    .filter((p) => p.goals >= minGoals)
    .reduce((acc, p) => {
      if (!acc[p.position]) acc[p.position] = [];
      acc[p.position].push(p);
      return acc;
    }, {});

  const report = Object.entries(grouped).map(([position, list]) => {
    const totalGoals = list.reduce((s, p) => s + p.goals, 0);
    const totalAssists = list.reduce((s, p) => s + p.assists, 0);
    const totalMatches = list.reduce((s, p) => s + p.matches, 0);
    const avgPerMatch = +((totalGoals + totalAssists) / totalMatches).toFixed(
      2,
    );
    return {
      position,
      count: list.length,
      totalGoals,
      totalAssists,
      totalMatches,
      avgPerMatch,
    };
  });

  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");

  positionOrder
    .filter((pos) => report.find((r) => r.position === pos))
    .forEach((pos) => {
      const r = report.find((r) => r.position === pos);
      console.log(`${r.position}:`);
      console.log(`- Số cầu thủ: ${r.count}`);
      console.log(`- Tổng bàn thắng: ${r.totalGoals}`);
      console.log(`- Tổng kiến tạo: ${r.totalAssists}`);
      console.log(`- Tổng số trận: ${r.totalMatches}`);
      console.log(`- Trung bình hiệu suất/trận: ${r.avgPerMatch}`);
      console.log(" ");
    });

  const totalTeamGoals = report.reduce((s, r) => s + r.totalGoals, 0);
  console.log("------------------------");
  console.log(`Tổng bàn thắng toàn đội : ${totalTeamGoals}`);
}

reportByPosition(players);
