// Adapted from Liubomir Borissov’s textinputdemo (PwES_vq9x).
let question, answer;
const replies = [
  ['dog', 'A good day to follow a scent.'],
  ['puma', 'Something just moved beyond the treeline.'],
  ['moon', 'Give it time. It always comes around.'],
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noLoop();
  answer = select('#answer');
  question = select('#question');
  select('form').elt.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = question.value().trim().toLowerCase();
    if (!input) return;
    const match = replies.find(([word]) => input.includes(word));
    answer.elt.textContent = match ? match[1] : 'Try asking about something you can see outside.';
    redraw();
  });
  select('button').elt.disabled = false;
}

function draw() {
  background('#1d3151');
  randomSeed(112);
  noFill();
  for (let i = 0; i < 160; i++) {
    stroke(247, 193, 145, random(10, 85));
    const x = random(width);
    const y = random(height);
    circle(x, y, random(1, 9));
  }
  stroke('#ebbc78');
  const unit = min(width, height);
  for (let i = 0; i < 9; i++) {
    circle(width / 2, height * 0.29, unit * (0.12 + 0.032 * i));
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
