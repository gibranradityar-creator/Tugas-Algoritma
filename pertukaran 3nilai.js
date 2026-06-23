const prompt = require("prompt-sync")({ sigint: true });

let x = Number(prompt("masukkan x: "));
let y = Number(prompt("masukkan y: "));
let z = Number(prompt("masukkan z: "));

let temp = x;
x = y;
y = z;
z = temp;

console.log("x = ", x);
console.log("y = ", y);
console.log("z = ", z);