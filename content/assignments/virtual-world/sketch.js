// Extends Borissov’s push/translate/pop study basic-3d-setup (sTliVI3Si).
const pitches = [220, 277.18, 329.63, 440];
let position = 0;
let bell;
let audio;

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  select('#chime').elt.addEventListener('click', playChime);
}

function draw() {
  background('#17243a');
  position = lerp(position, map(constrain(mouseX, 0, width), 0, width, -0.68, 0.68), 0.035);
  ambientLight(110, 105, 131);
  directionalLight(238, 184, 125, -0.5, 0.75, -1);
  const unit = min(width, height) / 7;
  rotateX(-0.22);
  rotateY(position);
  noStroke();
  push();
  translate(0, unit * 1.27, 0);
  ambientMaterial('#6f6a8c');
  box(unit * 5.8, unit * 0.14, unit * 3.3);
  pop();
  for (let i = 0; i < 4; i++) {
    push();
    translate((i - 1.5) * unit * 1.15, unit * 0.12, sin(i * 3) * unit);
    rotateY(frameCount * 0.012 + i);
    const glow = bell?.index === i && millis() - bell.start < 480;
    ambientMaterial(glow ? '#fff0b7' : ['#e0947b', '#e8ba78', '#aea7c7', '#8295a7'][i]);
    const heightFactor = 1.9 - i * 0.19;
    cone(unit * 0.5, unit * heightFactor, 5);
    pop();
  }
}

async function playChime() {
  audio ??= new AudioContext();
  await audio.resume();
  const index = ((bell?.index ?? -1) + 1) % pitches.length;
  bell = {index, start: millis()};
  const note = audio.createOscillator();
  const gain = audio.createGain();
  note.frequency.value = pitches[index];
  note.connect(gain).connect(audio.destination);
  const now = audio.currentTime;
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  note.start();
  note.stop(now + 0.66);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
