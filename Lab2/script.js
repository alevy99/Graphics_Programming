const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const radius = 15;
let x = 50;
let y = 50;
let dx = 3;   
let dy = 4;

function drawBall() {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "red";
  ctx.fill();
  ctx.closePath();
}

function animate() {
  // clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBall();
  
  x += dx;
  y += dy;
  
  if (y + radius > canvas.height) {
    y = canvas.height - radius;
    dy = -dy;
  } else if (y - radius < 0) {
    y = radius;
    dy = -dy;
  }
  
  if (x + radius > canvas.width) {
    x = canvas.width - radius;
    dx = -dx;
  } else if (x - radius < 0) {
    x = radius;
    dx = -dx;
  }
  
  requestAnimationFrame(animate);
  
}

animate();

