// Adapted from Liubomir Borissov’s Piet drawing events sketch (pSrZOrl9G).
function setup() {
  createCanvas(windowWidth, windowHeight);
  background('#f1e4cf');
  const unit = min(width, height);
  for (let i = 0; i < 85; i++) {
    const x = random(width);
    const y = random(height);
    stroke(43, 56, 68, 60);
    line(x, y, x + random(-unit / 3, unit / 3), y + random(-unit / 3, unit / 3));
  }
  noFill();
  stroke('#c95545');
  for (let radius = unit * 0.08; radius <= unit * 0.45; radius += 13) {
    circle(width / 2, height / 2, radius);
  }
}

function draw() {
  if (mouseIsPressed) {
    const diameter = map(constrain(mouseX, 0, width), 0, width, 7, 66);
    noFill();
    stroke(177, 47, 55, 78);
    circle(mouseX, mouseY, diameter);
  } else if (movedX || movedY) {
    stroke(28, 69, 101, 125);
    line(pmouseX, pmouseY, mouseX, mouseY);
  }
}

function keyPressed() {
  if (key === ' ') background('#f1e4cf');
}
