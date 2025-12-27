const player = document.getElementById("player");
const exit = document.getElementById("exit");
const mazeHint = document.getElementById("maze-hint");

let x = 10;
let y = 10;
const step = 20;

function movePlayer(dx, dy) {
  x += dx;
  y += dy;

  x = Math.max(0, Math.min(210, x));
  y = Math.max(0, Math.min(210, y));

  player.style.left = x + "px";
  player.style.top = y + "px";

  checkExit();
}

function checkExit() {
  const p = player.getBoundingClientRect();
  const e = exit.getBoundingClientRect();

  if (
    p.left < e.right &&
    p.right > e.left &&
    p.top < e.bottom &&
    p.bottom > e.top
  ) {
    mazeHint.textContent = "You found your way out.";
    unlockFinal();
  }
}

function unlockFinal() {
  toSurpriseBtn.disabled = false;
  toSurpriseBtn.classList.remove("cursor-not-allowed", "bg-blue-400/40");
  toSurpriseBtn.classList.add("bg-blue-400");
}

document.addEventListener("keydown", (e) => {
  if (level !== 2) return;

  if (e.key === "ArrowUp") movePlayer(0, -step);
  if (e.key === "ArrowDown") movePlayer(0, step);
  if (e.key === "ArrowLeft") movePlayer(-step, 0);
  if (e.key === "ArrowRight") movePlayer(step, 0);
});
