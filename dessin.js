let t = 0; // temps pour générer des mouvements organiques

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0); // fond noir
  noCursor(); // cache le curseur normal
  strokeWeight(2);
}

function draw() {
  // petit effet de transparence pour laisser des traces
  noStroke();
  fill(0, 10);
  rect(0, 0, width, height);

  // coordonnées du "pinceau vivant"
  let x = mouseX + 50 * sin(t * 2);
  let y = mouseY + 50 * cos(t * 3);

  // couleur dynamique
  let r = 150 + 100 * sin(t * 2);
  let g = 150 + 100 * sin(t * 3);
  let b = 150 + 100 * sin(t * 4);

  stroke(r, g, b);
  noFill();

  // dessine une courbe autour du curseur
  beginShape();
  for (let a = 0; a < TWO_PI; a += 0.3) {
    let radius = 20 + 10 * sin(a * 3 + t * 5);
    let px = x + cos(a) * radius;
    let py = y + sin(a) * radius;
    vertex(px, py);
  }
  endShape(CLOSE);

  // petit point lumineux pour suivre le curseur
  noStroke();
  fill(r, g, b);
  circle(mouseX, mouseY, 6);

  t += 0.02; // avance le temps
}
function keyPressed() {
  background(0);
}
