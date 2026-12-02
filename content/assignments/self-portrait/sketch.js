// Adapted from Liubomir Borissov’s eg01_selfportrait (SFJVsKN5X).
function setup() {
  createCanvas(windowWidth, windowHeight);
  noLoop();
}

function draw() {
  background('#efe0c7');
  const unit = min(width, height) / 400;
  translate(width / 2, height / 2);
  scale(unit);
  noStroke();
  rectMode(CENTER);
  fill('#23434d');
  rect(0, 144, 260, 114, 36);
  fill('#bf7058');
  rect(0, 90, 42, 74);
  ellipse(-78, -10, 29, 42);
  ellipse(78, -10, 29, 42);
  rect(0, -18, 150, 204, 47);
  fill('#272533');
  arc(0, -42, 158, 164, PI, TWO_PI);
  ellipse(-49, -66, 70, 52);
  fill('#f8ddad');
  ellipse(-30, -22, 39, 21);
  ellipse(30, -22, 39, 21);
  fill('#272533');
  circle(-28, -22, 14);
  circle(32, -22, 14);
  fill('#9a544b');
  triangle(3, -15, -12, 20, 12, 20);
  fill('#672f3c');
  arc(0, 38, 49, 31, 0, PI);
  fill('#f8ddad');
  circle(-78, 9, 9);
  circle(78, 9, 9);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
