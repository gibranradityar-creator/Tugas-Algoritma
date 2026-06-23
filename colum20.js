const prompt = require("prompt-sync")({ sigint: true });

let bulan = Number(prompt("masukkan nomor bulan 1-12: "));

if (bulan == 1) {
  console.log("januari");
} else if (bulan == 2) {
  console.log("februari");
} else if (bulan == 3) {
  console.log("maret");
} else if (bulan == 4) {
  console.log("april");
} else if (bulan == 5) {
  console.log("mei");
} else if (bulan == 6) {
  console.log("juni");
} else if (bulan == 7) {
  console.log("juli");
} else if (bulan == 8) {
  console.log("agustus");
} else if (bulan == 9) {
  console.log("september");
} else if (bulan == 10) {
  console.log("oktober");
} else if (bulan == 11) {
  console.log("november");
} else if (bulan == 12) {
  console.log("desember");
} else {
  console.log("nomor bulan salah");
}