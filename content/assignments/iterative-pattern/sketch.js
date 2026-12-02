// Adapted from Liubomir Borissov’s transformdrawingdemo (njReyz4dA).
let angle = 0.43;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background('#ece2cf');
  const tile = width / 6;
  rectMode(CENTER);
  for (let row = 0; row < ceil(height / tile); row++) {
    for (let col = 0; col < 6; col++) {
      push();
      translate((col + 0.5) * tile, (row + 0.5) * tile);
      rotate((row + col) % 2 ? angle : -angle);
      noStroke();
      fill('#23434d');
      rect(0, 0, tile * 0.73, tile * 0.21);
      rotate(HALF_PI);
      fill('#aa433a');
      rect(0, 0, tile * 0.62, tile * 0.11);
      fill('#d99c40');
      circle(0, 0, tile * 0.2);
      pop();
    }
  }
}

function mouseDragged() {
  angle += (mouseX - pmouseX) * 0.008;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
