let seq = [];
let res = [];

let started = false;
const btns = ["G","B","R","Y"]
let level = 0;

let allBtn = document.querySelectorAll("button");
let h4 = document.querySelector("h4")

document.addEventListener("keypress", () =>{
    if (started == false) {
        console.log("Game started....");
        started = true;

        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash")
    }, 300)
}

function btnClick(btn) {
    btn.classList.add("click");
    setTimeout(function() {
        btn.classList.remove("click")
    }, 250)
}

function levelUp() {
    level++;
    res = [];
    h4.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColour = btns[randIdx];
    let randBtn = document.querySelector(`.${randColour}`);
    let seqColor = randBtn.getAttribute("id")
    seq.push(seqColor);
    console.log(seq)
    // console.log(randBtn)
    btnFlash(randBtn)
};

function checkAns(idx) {
    // console.log("curr level : ",level)
    // idx = level-1;
    if(seq[idx] === res[idx]) {
        console.log("Same value.")
        if (res.length === seq.length){
            setTimeout(levelUp, 1000)
        }
    } else {
        h4.innerHTML = `GAME OVER! <br> YOUR SCORE WAS <b>${level}</b> PRESS ANY KEY TO START`;
        reset();
    }
}

function btnPress() {
    if (!started) return;
    console.log(this);
    let btn = this;
    btnClick(btn);

    let userColor = btn.getAttribute("id")
    res.push(userColor);
    console.log(userColor);
    checkAns(res.length-1);
}

function reset() {
    started = false;
    res = [];
    seq = [];
    level = 0;
}

for (btn of allBtn) {
    btn.addEventListener("click", btnPress);
}

