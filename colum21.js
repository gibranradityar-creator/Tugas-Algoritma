const prompt = require("prompt-sync")({ sigint: true });

let jam = Number(prompt("jam (hh): "));

let menit = Number(prompt("menit (mm): "));

let detik = Number(prompt("detik (ss): "));

detik = detik + 1;

if (detik == 60) {
  detik = 0;
  menit = menit + 1;
}

if (menit == 60) {
  menit = 0;
  jam = jam + 1;
}

if (jam == 24) {
  jam = 0;
}

console.log("jam baru = " + jam + ":" + menit + ":" + detik);