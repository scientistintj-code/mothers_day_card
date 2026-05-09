// Flip photo cards
function flipCard(card) {
  card.classList.toggle('flipped');
  startMusic(); // start music on first interaction
}

// Envelope open
function openEnvelope() {
  document.querySelector('.envelope').classList.toggle('open');
  startMusic(); // also start music if envelope is tapped
}

// Background color change on scroll
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = scrollY / docHeight;

  const shades = [
    '#ffdde1', '#ffc0cb', '#ffb6c1', '#ff99aa', '#ff6699'
  ];
  const index = Math.min(shades.length - 1, Math.floor(scrollPercent * shades.length));
  document.body.style.background = shades[index];
});

// Floating decorations
const decorations = document.querySelector('.decorations');
const symbols = ["💖","💝","🎀","🌸","💐","❤️"];

function createDecoration() {
  const span = document.createElement('span');
  span.className = 'decoration';
  span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.top = "-5vh";
  span.style.animationDuration = (8 + Math.random() * 6) + "s";
  decorations.appendChild(span);

  setTimeout(() => {
    span.remove();
  }, 14000);
}
setInterval(createDecoration, 1000);

// Music start on first interaction
let musicStarted = false;
function startMusic() {
  if (!musicStarted) {
    const music = document.getElementById('bg-music');
    music.volume = 0; // start silent
    music.play().then(() => {
      // fade in
      let vol = 0;
      const fade = setInterval(() => {
        if (vol < 1) {
          vol += 0.05;
          music.volume = vol;
        } else {
          clearInterval(fade);
        }
      }, 200);
    }).catch(err => {
      console.log("Music blocked until user interacts:", err);
    });
    musicStarted = true;
  }
}
