//===[Imports]===\\

//

//===[Variables]===\\

const gameCanvas = document.getElementById("gameCanvas");
const ctx02 = gameCanvas.getContext("2d");

// Player object
const player = {
    x: 50,
    y: 30,
    width: 30,
    height: 40,
    speed: 5,
    jumpPower: 12,
    gravity: 0.6,
    velocityY: 0,
    isJumping: false
};

/*Resize canvas to window size*/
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
    ctx02.fillStyle = "blue";
    ctx02.fillRect(player.x, player.y, player.width, player.height);
    //ctx02.drawImage(scalingCanvas, player.x, player.y, player.width, player.height);

    // Draw platforms
    platforms.forEach(platform => {
        ctx02.fillStyle = "green";
        ctx02.fillRect(platform.x, platform.y, platform.width, platform.height);
    });

    requestAnimationFrame(gameLoop);
}
gameLoop();