console.log("JS 已經連上");

const myName = "HC(抓JS變數)"; //const是存一個不會變得值 var才可以變，變成let
let kk = "kk";
kk = "aa";
console.log(kk);

const moreBtn = document.querySelector("#more-btn");
const moreIntro = document.querySelector("#more-intro");

console.log("還沒按按鈕"+moreIntro.classList);

function toggleIntro(){ //函式
    moreIntro.classList.toggle("kk");
    console.log("按下按鈕"+moreIntro.classList);
}

moreBtn.addEventListener("click",toggleIntro); //注意!!fun有加括號馬上執行，沒加括號點了才執行

document.querySelector("#title").textContent = `我是${myName}`;
document.querySelector("#nav-name").textContent = `我是${myName}`;
document.querySelector("#footer-name").textContent = `我是${myName}`;

console.log("JS END");