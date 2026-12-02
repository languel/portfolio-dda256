// Responds to the existing DDA256 image repaint grid example.
const chapters = ['Morning', 'Midday', 'Evening'];
const palettes = [[22, 37, 92, 218, 145, 110], [22, 78, 65, 243, 219, 142], [45, 20, 50, 255, 120, 73]];
let reference;
let chapter = 0;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  noLoop();
  reference = await loadImage('../../projects/project-09/sketch/assets/seurat-ref.png');
  reference.resize(72, 0);
  reference.loadPixels();
  redraw();
}

function draw() {
  background('#221f2d');
  if (!reference) return;
  const cell = width / reference.width;
  const shift = (height - reference.height * cell) / 2;
  const palette = palettes[chapter];
  noStroke();
  for (let y = 0; y < reference.height; y++) {
    for (let x = 0; x < reference.width; x++) {
      const i = (x + y * reference.width) * 4;
      const tone = (reference.pixels[i] + reference.pixels[i + 1] + reference.pixels[i + 2]) / 765;
      fill(lerp(palette[0], palette[3], tone), lerp(palette[1], palette[4], tone), lerp(palette[2], palette[5], tone));
      rect(x * cell, shift + y * cell, ceil(cell), ceil(cell));
    }
  }
  fill('#f9e5c7');
  textSize(max(15, width * 0.036));
  textAlign(CENTER, BOTTOM);
  text(chapters[chapter] + ' · tap or press →', width / 2, height - 18);
}

function mousePressed() {
  chapter = (chapter + 1) % chapters.length;
  redraw();
}

function keyPressed() {
  if (keyCode === RIGHT_ARROW) mousePressed();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
