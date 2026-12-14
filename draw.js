//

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
/**/
useBtn.addEventListener("click", function(){
    let saveImg = ctx.getImageData(0,0,drawCanvas.width, drawCanvas.height);
    export const scalingCanvas = document.createElement("CANVAS");
    const bgCtx = scalingCanvas.getContext('2d');
    scalingCanvas.width = saveImg.width;
    scalingCanvas.height = saveImg.height;
    scalingCanvas.putImageData(saveImg);
}); 
/**/

//function draw(){};