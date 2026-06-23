const prompt = require("prompt-sync")({ sigint: true });

let tinggi = Number(prompt("masukkan tinggi badan dalam centimeter (cm): "));

let beratpas = (tinggi - 100) * 0.9;

console.log("berat badan ideal =", beratpas, "kg");