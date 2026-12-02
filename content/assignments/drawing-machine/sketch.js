// Adapted from Borissov’s eg02_drawingmachines (be5JqxSCi).
const ink = ['#d5a956', '#ec8567', '#8dc9b4', '#e8d4a6'];

function setup() {
  createCanvas(windowWidth, windowHeight);
  background('#273245');
  const unit = min(width, height);
  for (let i = 0; i < 110; i++) {
    const t = i * 0.061;
    leaveMark(width / 2 + cos(t) * unit * 0.31, height / 2 + sin(2 * t) * unit * 0.15, t, unit * 0.06);
  }
}

function leaveMark(x, y, phase, size) {
  noStroke();
  for (let i = 0; i < 8; i++) {
    const angle = phase + i * TWO_PI / 8;
    fill(ink[i % ink.length]);
    circle(x + cos(angle) * size, y + sin(angle) * size, 1.5 + i * 0.45);
  }
}

function mouseDragged() {
  const distance = dist(mouseX, mouseY, pmouseX, pmouseY);
  const size = constrain(6 + distance, 8, 44);
  const count = max(1, ceil(distance / 4));
  const angle = atan2(mouseY - pmouseY, mouseX - pmouseX);
  for (let i = 1; i <= count; i++) {
    const fraction = i / count;
    leaveMark(lerp(pmouseX, mouseX, fraction), lerp(pmouseY, mouseY, fraction), angle, size);
  }
  return false;
}

function keyPressed() {
  if (key === ' ') background('#273245');
}
