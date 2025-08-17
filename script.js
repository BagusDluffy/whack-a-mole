/* ========= Whack-a-Mole + Sweet Pop-up ========= */
const scoreEl  = document.getElementById('score');
const timerEl  = document.getElementById('timer');
const holes    = document.querySelectorAll('.hole');
const startBtn = document.getElementById('startBtn');

// load SweetAlert2 dari CDN (ringan, tanpa asset)
const swalScript = document.createElement('script');
swalScript.src = 'https://cdn.jsdelivr.net/npm/sweetalert2@11';
document.head.appendChild(swalScript);

let score = 0;
let timeLeft = 30;
let lastHole;
let timerId;
let gameRunning = false;

/* ---------- helpers ---------- */
function randHole() {
  const idx = Math.floor(Math.random() * holes.length);
  const hole = holes[idx];
  return hole === lastHole ? randHole() : (lastHole = hole, hole);
}

function popMole() {
  if (!gameRunning) return;
  const hole = randHole();
  const mole = hole.querySelector('.mole');
  mole.classList.add('up');
  const showTime = Math.random() * 500 + 700; // 700-1200 ms
  setTimeout(() => {
    mole.classList.remove('up');
    if (gameRunning) setTimeout(popMole, Math.random() * 250 + 200);
  }, showTime);
}

function tick() {
  timerEl.textContent = --timeLeft;
  if (timeLeft <= 0) endGame();
}

function endGame() {
  gameRunning = false;
  clearInterval(timerId);
  holes.forEach(h => h.querySelector('.mole').classList.remove('up'));

  // pop-up cantik via SweetAlert2
  Swal.fire({
    title: '⏰ Waktu Habis!',
    html: `<b style="font-size:2rem">${score}</b> tikus berhasil dipukul!`,
    icon: 'success',
    confirmButtonText: '🔄 Main Lagi',
    confirmButtonColor: '#ff7043',
    background: '#fff8e1',
    color: '#333',
    showClass: { popup: 'animate__animated animate__bounceIn' },
    hideClass: { popup: 'animate__animated animate__fadeOut' }
  }).then(() => {
    startBtn.disabled = false;
    startBtn.textContent = '🔄 Main Lagi';
  });
}

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreEl.textContent = 0;
  timerEl.textContent = 30;
  gameRunning = true;
  startBtn.disabled = true;

  timerId = setInterval(tick, 1000);
  popMole();
}

/* ---------- event listeners ---------- */
startBtn.addEventListener('click', startGame);

holes.forEach(hole => {
  hole.addEventListener('click', () => {
    if (!gameRunning) return;
    const mole = hole.querySelector('.mole');
    if (!mole.classList.contains('up')) return;

    score++;
    scoreEl.textContent = score;
    mole.classList.remove('up');
    hole.classList.add('hit');
    setTimeout(() => hole.classList.remove('hit'), 150);
  });
});