const openButton = document.querySelector("#openLetter");
const letter = document.querySelector("#letter");

openButton.addEventListener("click", () => {
  letter.scrollIntoView({ behavior: "smooth" });
});

const canvas = document.querySelector("#stars");
const context = canvas.getContext("2d");

let stars = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(90, Math.floor((width * height) / 15000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 0.8 + 0.2,
    alpha: Math.random() * 0.55 + 0.1,
  }));
}

function drawStars() {
  context.clearRect(0, 0, width, height);
  for (const star of stars) {
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, 248, 250, ${star.alpha})`;
    context.fill();
  }
  requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  drawStars();
}
