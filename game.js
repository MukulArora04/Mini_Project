const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 400;

let playerHP = 100;
let compHP = 100;
let playerMoves = [];

function updateHP() {
    document.getElementById("playerHP").style.width = playerHP + "%";
    document.getElementById("compHP").style.width = compHP + "%";
}

function aiMove() {
    if (playerMoves.length < 3) {
        return Math.floor(Math.random() * 3);
    }

    let freq = [0,0,0];
    playerMoves.slice(-5).forEach(m => freq[m]++);

    let predicted = freq.indexOf(Math.max(...freq));

    // counter logic
    if (predicted === 0) return 2;
    if (predicted === 1) return 0;
    if (predicted === 2) return 1;
}

function play(player) {
    let computer = aiMove();
    playerMoves.push(player);

    if (player === computer) return;

    if (
        (player === 0 && computer === 1) ||
        (player === 1 && computer === 2) ||
        (player === 2 && computer === 0)
    ) {
        compHP -= 20;
        animate(player);
    } else {
        playerHP -= 20;
        animate(computer);
    }

    updateHP();

    if (playerHP <= 0) alert("💀 You Lost!");
    if (compHP <= 0) alert("🏆 You Won!");
}

function animate(type) {
    if (type === 2) explosion();
    if (type === 0) snakeMove();
    if (type === 1) splash();
}

function explosion() {
    for(let i=0;i<50;i++){
        let x = 300;
        let y = 200;
        let dx = (Math.random()-0.5)*10;
        let dy = (Math.random()-0.5)*10;

        setTimeout(()=>{
            ctx.fillStyle = "orange";
            ctx.beginPath();
            ctx.arc(x+dx*i, y+dy*i, 3, 0, Math.PI*2);
            ctx.fill();
        }, i*20);
    }
}

function snakeMove(){
    let x=0;
    let interval = setInterval(()=>{
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle="green";
        ctx.fillRect(x,200,50,20);
        x+=10;
        if(x>600) clearInterval(interval);
    },30);
}

function splash(){
    for(let i=0;i<40;i++){
        let x=300+Math.random()*50;
        let y=200+Math.random()*50;
        ctx.fillStyle="cyan";
        ctx.beginPath();
        ctx.arc(x,y,5,0,Math.PI*2);
        ctx.fill();
    }
}

updateHP();
