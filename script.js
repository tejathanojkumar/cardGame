const gameBoard = document.getElementById("game-board");
const statusText = document.getElementById("status");
const optionButtons = document.querySelectorAll(".options button");

let flippedCards = [];
let matchedCount = 0;
let cardImages = [];

// 🖼️ Anime images
const animeImages = [
    "images/eren.jpg",
  "images/gojo.jpg",
  "images/jinwoo.jpg",
  "images/levi.jpg",
  "images/zoro.jpg",
  "images/luffy.jpg",
  "images/light.jpg"
];

optionButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const size = parseInt(btn.dataset.size);
    startGame(size);
  });
});

function startGame(size) {
  const totalCards = size * 2; // two rows layout
  const pairsNeeded = Math.floor(totalCards / 2);

  const chosenImages = animeImages.slice(0, pairsNeeded);
  cardImages = shuffle([...chosenImages, ...chosenImages]);

  renderBoard(size);
  flippedCards = [];
  matchedCount = 0;
  statusText.textContent = "🃏 Find all matching pairs!";
}

function renderBoard(size) {
  gameBoard.innerHTML = "";
  const columns = Math.ceil(size);
  gameBoard.style.gridTemplateColumns = `repeat(${columns}, 160px)`;

  cardImages.forEach((imgSrc) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = imgSrc;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">🎴</div>
        <div class="card-back"><img src="${imgSrc}" alt="anime"></div>
      </div>
    `;

    card.addEventListener("click", () => flipCard(card));
    gameBoard.appendChild(card);
  });
}

function flipCard(card) {
  if (flippedCards.length === 2 || card.classList.contains("flipped")) return;

  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    setTimeout(checkMatch, 600);
  }
}

function checkMatch() {
  const [c1, c2] = flippedCards;

  if (c1.dataset.value === c2.dataset.value) {
    matchedCount++;
    flippedCards = [];

    if (matchedCount * 2 === cardImages.length) {
      statusText.textContent = "🎉 You won! All pairs matched!";
      triggerConfetti();
    }
  } else {
    c1.classList.remove("flipped");
    c2.classList.remove("flipped");
    flippedCards = [];
  }
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* 🎇 Confetti / Crackers Effect — Falling from Top */
function triggerConfetti() {
  const canvas = document.createElement("canvas");
  canvas.id = "confetti";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.position = "fixed";
  canvas.style.top = 0;
  canvas.style.left = 0;
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = 9999;

  const confettis = [];
  const colors = ["#ff4081", "#ffb300", "#00e676", "#2196f3", "#ffffff"];

  // 🎉 Confetti pieces start above screen (falling down)
  for (let i = 0; i < 180; i++) {
    confettis.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: Math.random() * 8 + 4,
      h: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 3,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5,
      opacity: Math.random() * 0.8 + 0.2
    });
  }

  let animation;
  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettis.forEach((c) => {
      ctx.save();
      ctx.globalAlpha = c.opacity;
      ctx.translate(c.x, c.y);
      ctx.rotate((c.rotation * Math.PI) / 180);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();

      c.y += c.speed;
      c.rotation += c.rotationSpeed;

      if (c.y > canvas.height + 10) {
        c.y = Math.random() * -50;
        c.x = Math.random() * canvas.width;
      }
    });
    animation = requestAnimationFrame(drawConfetti);
  }

  drawConfetti();

  // Stop after 7 seconds
  setTimeout(() => {
    cancelAnimationFrame(animation);
    canvas.remove();
  }, 7000);
}
