// Adapted from the constructor and population in Borissov’s creature-lb (xvkcPMKCs).
const usePopulation = new URLSearchParams(location.search).has('population');
const palette = ['#e7ac5b', '#d9756b', '#9ebd9b', '#888fbc', '#dfa4bd', '#b4c0c9'];
let population = [];

class Creature {
  constructor(x, y, size, tint, legs, phase) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.tint = tint;
    this.legs = legs;
    this.phase = phase;
  }

  draw() {
    push();
    translate(this.x * width, this.y * height);
    scale(this.size * min(width, height));
    translate(0, sin(frameCount * 0.045 + this.phase) * 0.045);
    stroke(this.tint);
    strokeWeight(0.037);
    for (let i = 0; i < this.legs; i++) {
      const x = map(i, 0, this.legs - 1, -0.28, 0.28);
      const drift = sin(frameCount * 0.07 + i + this.phase) * 0.09;
      line(x, 0.14, x + drift, 0.4);
    }
    noStroke();
    fill(this.tint);
    ellipse(0, 0, 1, 0.61);
    fill('#25273d');
    circle(-0.15, -0.05, 0.095);
    circle(0.15, -0.05, 0.095);
    pop();
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  population = usePopulation
    ? palette.map((tint, i) => new Creature((i % 3 + 0.5) / 3, i < 3 ? 0.29 : 0.69, 0.19 + i * 0.016, tint, i + 3, i))
    : [new Creature(0.5, 0.48, 0.58, palette[0], 5, 0)];
}

function draw() {
  background(usePopulation ? '#343252' : '#244953');
  population.forEach(creature => creature.draw());
}

function mousePressed() {
  const x = mouseX / width;
  const y = mouseY / height;
  if (usePopulation) {
    population.push(new Creature(x, y, random(0.12, 0.25), random(palette), floor(random(3, 8)), frameCount));
    if (population.length > 18) population.shift();
  } else {
    const creature = population[0];
    creature.tint = random(palette.filter(tint => tint !== creature.tint));
    creature.legs = creature.legs === 8 ? 3 : creature.legs + 1;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
