const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const radius = 15;
let x = 50;
let y = 50;
let dx = 3;   
let dy = 4;

class Ball {
  constructor(xpos, ypos, xvel, yvel, r) {
    this.xpos = xpos;
    this.ypos = ypos;
    this.xvel = xvel;
    this.yvel = yvel;
    this.r = r;
  }

  // draw 
  draw() {
    ctx.beginPath();
    ctx.arc(this.xpos, this.ypos, this.r, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();
    ctx.closePath();
  }
  
  move() {
    this.xpos += this.xvel;
    this.ypos += this.yvel;
  }
  
  bounce() {
    if (this.ypos + this.r > canvas.height) {
      this.ypos = canvas.height - this.r;
      this.yvel = -this.yvel;
    } else if (this.ypos - this.r < 0) {
      this.ypos = this.r;
      this.yvel = -this.yvel;
    }

    if (this.xpos + this.r > canvas.width) {
      this.xpos = canvas.width - this.r;
      this.xvel = -this.xvel;
    } else if (this.xpos - this.r < 0) {
      this.xpos = this.r;
      this.xvel = -this.xvel;
    }
  }
}

const ball = new Ball(50, 50, 3, 4, 10);

function animate() {
  // clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);  
  
  x += dx;
  y += dy;
  
  ball.draw();
  ball.move();
  ball.bounce();
  
  drawPacman(300, 200, 50);
  
  requestAnimationFrame(animate);
  
}

function drawPacman(x, y, r) {
  const mouth = Math.PI / 6; // 30 degrees

  ctx.beginPath();
  ctx.moveTo(x, y); // start from the center
  ctx.arc(x, y, r, mouth, Math.PI * 2 - mouth); 
  ctx.closePath(); 
  ctx.fillStyle = "yellow";
  ctx.fill();
  ctx.strokeStyle = "black";
  ctx.stroke();

  // eye
  ctx.beginPath();
  ctx.arc(x + r * 0.1, y - r * 0.5, r * 0.1, 0, Math.PI * 2);
  ctx.fillStyle = "black";
  ctx.fill();
}

drawPacman(300, 200, 50);

animate();

