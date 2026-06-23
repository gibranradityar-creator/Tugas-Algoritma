const prompt = require("prompt-sync")({ sigint: true });

let angka = parseFloat(prompt("masukkan angka: "));

if (angka % 4 === 0) {
  console.log("angka tersebut adalah kelipatan 4");
} else {
  console.log("angka tersebut bukan kelipatan 4");
}