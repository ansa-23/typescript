"use strict";
// console.log("hi");
let num = document.getElementById("no");
let btn = document.getElementById("btn");
function my() {
    let num1 = Number(num.value);
    if (num1 % 2 === 0) {
        alert("even number");
    }
    else {
        alert("odd number");
    }
}
btn.addEventListener("click", my);
