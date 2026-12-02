// Builds on the position and velocity model in the DDA256 simple particles demo.
const sparks = [];

class Seed {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-1.8, 1.8);
    this.vy = random(-3.6, -0.8);
    this.age = 0;
    this.lifespan = floor(random(45, 150));
    this.size = random(2, 10);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.027;
    this.age++;
    return this.age < this.lifespan;
  }

  draw() {
    const remaining = 1 - this.age / this.lifespan;
    noStroke();
    fill(246, 197, 102, remaining * 125);
    circle(this.x, this.y, this.size * remaining * 3);
    fill(255, 241, 190, remaining * 255);
    circle(this.x, this.y, this.size * remaining);
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  background('#132938');
}

function draw() {
  background(19, 41, 56, 45);
  sparks.push(new Seed(width * (0.5 + 0.27 * sin(frameCount * 0.016)), height * 0.67));
  if (mouseIsPressed) {
    for (let i = 0; i < 5; i++) sparks.push(new Seed(mouseX, mouseY));
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    if (sparks[i].update()) sparks[i].draw();
    else sparks.splice(i, 1);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
