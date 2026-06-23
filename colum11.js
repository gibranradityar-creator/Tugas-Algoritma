const prompt = require("prompt-sync")({ sigint: true });

let x = Number(prompt("masukkan nilai x: "));
let y = Number(prompt("masukkan nilai y: "));

if (x > 0 && y > 0) {
  console.log("titik berada di dalam Kuadran I");
} else if (x < 0 && y > 0) {
  console.log("titik berada di dalam Kuadran II");
} else if (x < 0 && y < 0) {
  console.log("titik berada di dalam Kuadran III");
} else if (x > 0 && y < 0) {
  console.log("titik berada di dalam Kuadran IV");
} else {
  console.log("titik tidak berada di dalam kuadran manapun");
}