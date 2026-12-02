// Fictional minutes spent drawing after class. Replace with a dataset you can document.
const sessions = [12, 38, 21, 55, 45, 18, 31];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noLoop();
  const control = select('#day');
  sessions.forEach((_, i) => control.option(new Intl.DateTimeFormat('en', {weekday: 'long', timeZone: 'UTC'}).format(new Date(Date.UTC(2026, 10, 23 + i))), i));
  control.changed(() => redraw());
}

function draw() {
  background('#3b2f40');
  const day = Number(select('#day').value()) || 0;
  select('#minutes').elt.textContent = sessions[day] + ' minutes · fictional data';
  translate(width / 2, height * 0.53);
  const unit = min(width, height);
  noStroke();
  sessions.forEach((minutes, i) => {
    push();
    rotate(i * TWO_PI / sessions.length - HALF_PI);
    const length = map(minutes, 0, 55, 0, unit * 0.36);
    fill(i === day ? '#ffd791' : '#ba839d');
    ellipse(length / 2 + unit * 0.05, 0, length, unit * 0.088);
    pop();
  });
  fill('#ffd791');
  circle(0, 0, unit * 0.096);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
