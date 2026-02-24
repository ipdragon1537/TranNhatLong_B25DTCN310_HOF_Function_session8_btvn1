const squad = [
  ["Nguyen Van A", 10, "`FW"],
  ["Tran Van B", 5, "MF"],
  ["Le Van C", 2, "DF"],
  ["Pham Van D", 12, "FW"],
  ["Hoang Van E", 0, "GK"],
  ["Dang Van F", 7, "MF"],
];

function showMenu() {
  console.log("\n--- QUẢN LÝ ĐỘI BÓNG ---");
  console.log("1. Xem danh sách");
  console.log("2. Tìm kiếm (Find)");
  console.log("3. Lọc vị trí (Filter)");
  console.log("4. Tổng bàn thắng (Reduce)");
  console.log("5. Kiểm tra hiệu suất (Some/Every)");
  console.log("0. Thoát");
}
function danhSach() {
  squad.forEach(([name, goals, pos]) =>
    console.log(`${name} (${pos}): ${goals} bàn thắng`),
  );
}
function timKiem(name) {
  const p = squad.find(([n]) => n.toLowerCase() === name.toLowerCase());
  p
    ? console.log(`=> ${p[0]} | Vị trí: ${p[2]} | Bàn thắng: ${p[1]}`)
    : console.log("=> Không tìm thấy cầu thủ!");
}
function locViTri(pos) {
  const result = squad.filter(
    ([, , p]) => p.toUpperCase() === pos.toUpperCase(),
  );
  if (!result.length) return console.log("=> Không có cầu thủ ở vị trí này.");
  console.log("KẾT QUẢ LỌC:");
  result.forEach(([name, goals]) => console.log(`- ${name} (${goals} bàn)`));
}
function tongBanThang() {
  const total = squad.reduce((sum, [, goals]) => sum + goals, 0);
  console.log(`Tổng số bàn thắng toàn đội: ${total} bàn`);
}
function kiemTraHieuSuat() {
  const chuaGhiBan = squad.some(([, goals]) => goals === 0);
  const tatCaGhiBan = squad.every(([, goals]) => goals > 0);
  console.log(
    chuaGhiBan
      ? "Có cầu thủ chưa ghi bàn."
      : "Không có cầu thủ nào chưa ghi bàn.",
  );
  console.log(
    tatCaGhiBan
      ? "Tất cả cầu thủ đều đã ghi bàn."
      : "Chưa phải tất cả cầu thủ đều ghi bàn.",
  );
}
function main() {
  showMenu();
  const choice = prompt("Bạn chọn: ");

  if (choice === "1") {
    danhSach();
  } else if (choice === "2") {
    const name = prompt("Nhập tên cầu thủ: ");
    timKiem(name.trim());
  } else if (choice === "3") {
    const pos = prompt("Nhập vị trí muốn lọc (FW/MF/DF/GK): ");
    locViTri(pos.trim());
  } else if (choice === "4") {
    tongBanThang();
  } else if (choice === "5") {
    kiemTraHieuSuat();
  } else if (choice === "0") {
    console.log("=> Hẹn gặp lại!");
    return;
  } else {
    console.log("=> Lựa chọn không hợp lệ!");
  }
  main();
}
main();
