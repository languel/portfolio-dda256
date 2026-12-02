// Combines the gesture, transformation, array, and finite-lifespan studies.
const marks = [];
const inks = [[240, 225, 163], [229, 153, 135], [152, 214, 200]];
let ink = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  select('#ink').elt.addEventListener('click', (event) => {
    ink = (ink + 1) % inks.length;
    event.currentTarget.textContent = 'Ink · ' + ['gold', 'rose', 'mint'][ink];
  });
}

function draw() {
  background('#233049');
  const unit = min(width, height) / 400;
  translate(width / 2, height / 2);
  scale(unit);
  for (let i = 0; i < 36; i++) {
    const angle = i * TWO_PI / 36;
    const radius = 88 + 30 * sin(angle * 3 + frameCount * 0.015);
    noStroke();
    fill(173, 194, 205, 150);
    circle(cos(angle) * radius, sin(angle) * radius, 3 + 4 * sin(angle * 4 + frameCount * 0.022) ** 2);
  }

  if (frameCount % 4 === 0) {
    const t = frameCount * 0.031;
    marks.push({x: cos(t) * 85, y: sin(t * 3) * 92, angle: t, spread: 6, birth: frameCount, color: inks[0]});
  }
  for (let i = marks.length - 1; i >= 0; i--) {
    const mark = marks[i];
    const life = 1 - (frameCount - mark.birth) / 180;
    if (life <= 0) {
      marks.splice(i, 1);
      continue;
    }
    push();
    translate(mark.x, mark.y);
    rotate(mark.angle);
    stroke(...mark.color, 255 * life);
    line(-mark.spread / 2, 0, mark.spread / 2, 0);
    pop();
  }
}

function mouseDragged() {
  const unit = min(width, height) / 400;
  const dx = mouseX - pmouseX;
  const dy = mouseY - pmouseY;
  marks.push({
    x: (mouseX - width / 2) / unit,
    y: (mouseY - height / 2) / unit,
    angle: atan2(dy, dx) + HALF_PI,
    spread: constrain(Math.hypot(dx, dy) / unit, 3, 54),
    birth: frameCount,
    color: inks[ink],
  });
  return false;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
