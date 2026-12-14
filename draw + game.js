/***************************************************
 * draw.js
***************************************************/


//===[Variables]===\\

//==[Canvas and Drawing]==\\
let drawCanvas = document.getElementById("drawCanvas");
let ctx = drawCanvas.getContext("2d");
let inColor = document.getElementById("inColor");
let inStroke = document.getElementById("inStroke");
let isDrawing = false;
//let saveImg = null;

//==[Input Status]==\\
let arrStatusIcon = [
    "./images/icon/status icons/Tech/Yellow Warning [Alert].png",
    "./images/icon/status icons/Tech/Blue Check.png",
    "./images/icon/status icons/Tech/Red X 1.png"
    //"./images/icon/status icons/tech/",
];
let statusIcon = document.querySelector(".statusIcon");
let required = document. querySelectorAll(".required");

//==[Input Handling]==\\
let imgName = document.getElementById("imgName");
let useBtn = document.getElementById("useBtn");
let saveBtn = document.getElementById("saveBtn");
let clearBtn = document.getElementById("clearBtn");

//===[Initial Conditions]===\\

ctx.fillStyle = "#fff";
ctx.fillRect(0,0,drawCanvas.width, drawCanvas.height);
statusIcon.src = arrStatusIcon[0];

//===[Event Listeners]===\\

//-v-mouse is pressed in canvas-v-\\
drawCanvas.addEventListener("mousedown", function(event){
    isDrawing = true;
    ctx.beginPath();
    let canvasBdr = drawCanvas.getBoundingClientRect();

    let scaleX = drawCanvas.width / canvasBdr.width;
    let scaleY = drawCanvas.height / canvasBdr.height;

    let x = (event.clientX - canvasBdr.left) * scaleX;
    let y = (event.clientY - canvasBdr.top) * scaleY;
    ctx.moveTo(x, y);
});
drawCanvas.addEventListener("mousemove", function(event){
    if (!isDrawing) return;

    //---change color and width of line
    ctx.strokeStyle = inColor.value;
    ctx.lineWidth = inStroke.value;

    //---Make line follow mouse
    let canvasBdr = drawCanvas.getBoundingClientRect();
    
    let scaleX = drawCanvas.width / canvasBdr.width;
    let scaleY = drawCanvas.height / canvasBdr.height;

    let x = (event.clientX - canvasBdr.left) * scaleX;
    let y = (event.clientY - canvasBdr.top) * scaleY;

    ctx.lineTo(x, y);

    //Draw line
    ctx.stroke();
});
drawCanvas.addEventListener("mouseup", function(event){
    isDrawing = false;
})
clearBtn.addEventListener("click", function(event){
    statusIcon.src = arrStatusIcon[0];
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);
    required.forEach(i =>{i.textContent="";});
})
saveBtn.addEventListener("click", function(){
    let canvasImg = drawCanvas.toDataURL("image/png");
    let link = document.createElement("A");
    if (imgName.value.trim()){
        statusIcon.src = arrStatusIcon[1];
        link.download = imgName.value + ".png";
        link.href = canvasImg;
        link.click();
        required.forEach(i =>{i.textContent="";});
    }else{
        statusIcon.src = arrStatusIcon[2];
        required.forEach(i =>{i.textContent=" (required field)";});
    }
})
/**
useBtn.addEventListener("click", function(){
}); 
/**/

//function draw(){};



/**************************************************
 * To be Organized
***************************************************/

let isClicked = false;
useBtn.addEventListener("click", function(){isClicked = true});


/***************************************************
 * game.js
***************************************************/


// test code

/**
function supportsCanvas() {
  var canvas = document.getElementById('gameCanvas');
  return !!canvas.getContext && !!canvas.getContext('2d');
}
if (supportsCanvas()) {
  // proceed with drawing
  console.log("context loaded");
} else {
  console.log('Canvas not supported');
}
/**/

//===[Variables]===\\

const gameCanvas = document.getElementById("gameCanvas");
const ctx02 = gameCanvas.getContext("2d");

// Player object
const player = {
    x: 70,
    y: 30,
    width: 30,
    height: 40,
    speed: 5,
    jumpPower: 12,
    gravity: 0.6,
    velocityY: 0,
    isJumping: false
};

/**/
gameCanvas.width = 700;
gameCanvas.height = 400;
/**/

// Platforms
const platforms = [
    { x: 0, y: gameCanvas.height-50, width: gameCanvas.width, height: 400}
];

// Controls
document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft" || event.key === "a") player.x -= player.speed;
    if (event.key === "ArrowRight" || event.key === "d") player.x += player.speed;
    if (event.key === "ArrowUp" || event.key === "w" && !player.isJumping) {
        player.velocityY = -player.jumpPower;
        player.isJumping = true;
    }
});

// Game loop
function gameLoop() {
    ctx02.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

    // Apply gravity
    player.velocityY += player.gravity;
    player.y += player.velocityY;

    // Platform collision
    platforms.forEach(platform => {
        if (player.y + player.height > platform.y &&
            player.y + player.height < platform.y + platform.height &&
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width) {
        player.y = platform.y - player.height;
        player.velocityY = 0;
        player.isJumping = false;
        }
    });

    // Draw player
    if(isClicked == true){
        let saveImg = ctx.getImageData(0, 0, drawCanvas.width, drawCanvas.height);
        const scalingCanvas = document.createElement('CANVAS');
        const scalingCtx = scalingCanvas.getContext('2d');
        scalingCanvas.width = saveImg.width;
        scalingCanvas.height = saveImg.height;
        scalingCtx.putImageData(saveImg, 0, 0);
        scalingCtx.imageSmoothingEnabled = true;
        ctx02.drawImage(scalingCanvas, player.x, player.y, player.width, player.height);
    }else if(isClicked == false){

        //style definitions
        ctx02.fillStyle = "rgb(255, 255, 255)";
        ctx02.strokeStyle = "rgb(255, 0, 0)";
        ctx02.lineWidth = 3;

        //player perimeter
        ctx02.fillRect(player.x, player.y, player.width, player.height);
        ctx02.strokeRect(player.x, player.y, player.width, player.height);

        // Red X
        ctx02.beginPath();
        // Line 1
        ctx02.moveTo(player.x, player.y);
        ctx02.lineTo(player.x + player.width, player.y + player.height);
        // Line 2
        ctx02.moveTo(player.x + player.width, player.y);
        ctx02.lineTo(player.x, player.y + player.height);
        ctx02.stroke();
    }
    

    // Draw platforms
    platforms.forEach(platform => {
        ctx02.fillStyle = "rgb(100, 255, 100)";
        ctx02.fillRect(platform.x, platform.y, platform.width, platform.height);
    });

    requestAnimationFrame(gameLoop);
}
gameLoop();