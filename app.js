let seq = [];
let res = [];

let started = false;
let canClick = false;
const btns = ["G", "B", "R", "Y"];
let level = 0;

let allBtn = document.querySelectorAll("button");
let h4 = document.querySelector("h4");

function startGame() {
    if (!started) {
        started = true;
        levelUp();
    }
}

document.addEventListener("keydown", startGame);
document.addEventListener("click", startGame);

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);
}

function btnClick(btn) {
    btn.classList.add("click");
    setTimeout(function () {
        btn.classList.remove("click");
    }, 250);
}

function levelUp() {
    canClick = false;
    level++;
    res = [];
    h4.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColour = btns[randIdx];
    let randBtn = document.querySelector(`.${randColour}`);
    let seqColor = randBtn.getAttribute("id");
    seq.push(seqColor);

    btnFlash(randBtn);

    setTimeout(function () {
        canClick = true;
    }, 300);
}

function checkAns(idx) {
    if (seq[idx] === res[idx]) {
        if (res.length === seq.length) {
            canClick = false;
            setTimeout(levelUp, 1000);
        }
    } else {
        h4.innerHTML = `GAME OVER! <br> YOUR SCORE WAS <b>${level - 1}</b> <br> TAP OR PRESS ANY KEY TO START`;
        reset();
    }
}

function btnPress(e) {
    if (!started) return;

    e.stopPropagation();
    if (!canClick) return;

    let btn = this;
    btnClick(btn);

    let userColor = btn.getAttribute("id");
    res.push(userColor);
    checkAns(res.length - 1);
}

function reset() {
    started = false;
    canClick = false;
    res = [];
    seq = [];
    level = 0;
}

for (let btn of allBtn) {
    btn.addEventListener("click", btnPress);
}
