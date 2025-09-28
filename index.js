const can = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


console.log("ctx");
console.log("c");



// ctx.beginPath();
// ctx.moveTo(50, 100);
// ctx.lineTo(120, 50);
// ctx.stroke();

// ctx.beginPath();
// ctx.moveTo(120, 50);
// ctx.lineTo(280, 50);
// ctx.stroke();

// ctx.beginPath();
// ctx.moveTo(30, 50);
// ctx.lineTo(100, 150);
// ctx.stroke();
// ctx.beginPath()
// ctx.arc(165, 430, 5, 0, 2 * Math.PI);
// ctx.fillStyle = "gray";
// ctx.fill();

ctx.beginPath();
ctx.moveTo(30, 200);
ctx.lineTo(180, 70);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(330, 200);
ctx.lineTo(180, 70);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(30, 200);
ctx.lineTo(330, 200);
ctx.stroke();

ctx.fillStyle ="orange";
ctx.fillRect(55, 200, 250, 300);
// let fillRectWidth = 250;
// let fillRectHeight = 300;


// ctx.beginPath();
// ctx.moveTo(60, 400);
// ctx.lineTo(60, 200);
// ctx.stroke();


// ctx.beginPath();
// ctx.moveTo(300, 400);
// ctx.lineTo(300, 200);
// ctx.stroke();

// ctx.beginPath();
// ctx.moveTo(58, 400);
// ctx.lineTo(300, 400);
// ctx.stroke();

ctx.fillStyle = "black";
ctx.fillRect(150, 410, 60, 100);
ctx.fillText("The White House", 120, 40);

ctx.beginPath()
ctx.arc(165, 430, 5, 0, 2 * Math.PI);
ctx.fillStyle = "gray";
ctx.fill();



let ball = 300;
let ballSpeed = 3;
let radius = 20;
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(350, 0, canvas.width, canvas.height);
   

ctx.beginPath();
ctx.arc(400, ball, radius, 0, 2 * Math.PI);
ctx.fill(); 
ball += ballSpeed;

if (ball + radius > canvas.height || ball - 20 < 0) {
    ballSpeed = -ballSpeed;

}


}
animate();