const prompt = require("prompt-sync")({ sigint: true });

let day1 = Number(prompt("tanggal 1: "));
let month1 = Number(prompt("bulan 1: "));
let years1 = Number(prompt("tahun 1: "));

let day2 = Number(prompt("tanggal 2: "));
let month2 = Number(prompt("bulan 2: "));
let years2 = Number(prompt("tahun 2: "));

let total1 = years1 * 365 + month1 * 30 + day1;
let total2 = years2 * 365 + month2 * 30 + day2;

let selisih = Math.abs(total2 - total1);

let tahun = Math.floor(selisih / 365);
let bulan = Math.floor((selisih % 365) / 30);
let hari = (selisih % 365) % 30;

console.log("Selisih:");
console.log(tahun + " tahun");
console.log(bulan + " bulan");
console.log(hari + " hari");