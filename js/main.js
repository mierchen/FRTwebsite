console.log("JS 已經連上");

const myName = "HC(抓JS變數)"; //const是存一個不會變得值 var才可以變，變成let
let kk = "kk";
kk = "aa";
console.log(kk);

document.querySelector("#title").textContent = `我是${myName}`;
document.querySelector("#nav-name").textContent = `我是${myName}`;
document.querySelector("#footer-name").textContent = `我是${myName}`;

console.log("JS END");