const DEFAULT_DATA = {
  question: "Will you be my Girlfriend?? 💕",
  yesHeader: "I knew you'd say yes",
  songTitle: "UNTIL I FOUND YOU",
  songArtist: "STEPHEN SANCHEZ",
  videoSrc: "song.mp4",
  videoName: "song.mp4",
  memories: [
    { caption: "The day everything started ✨", emoji: "🌸", image: "1.jpg" },
    { caption: "My favorite smile in the world 🥰", emoji: "🍓", image: "2.jpg" },
    { caption: "Here's to forever with you 💑", emoji: "🧸", image: "3.jpg" }
  ],
  letter: `My Dearest,\n\nBefore I met you, I used to feel like I had lost something and had forgotten myself in the past—until I found you. Your presence brought light and hope into my life, and made me want to love again with all my heart.\n\nEvery moment with you feels like my favorite song on repeat. Thank you for bringing so much laughter, warmth, and sweetness into my life.\n\nNo matter how many times I'd have to ask, I will always choose you, and I want to stay close to you, think of you, and love you forever—today, tomorrow, and every day after.\n\nForever yours,\nWith all my love 💕`
};

let appData = JSON.parse(localStorage.getItem('loveSiteData_localVideo_v1')) || structuredClone(DEFAULT_DATA);
let pendingVideoUrl = null;
let pendingVideoName = null;

// State for growing YES button & Video Player
let noClickCount = 0;
let yesScale = 1;
let noScale = 1;

const noPhrases = [
  "Wait... are you sure? 🥺",
  "Think again, cutie! 💭",
  "Are you really pressing No?! 😢",
  "okay now you're just playing...",
  "My heart is breaking a little 💔",
  "Nice try, you can't escape love! 💕",
  "Just click the big green YES! 🥰"
];

// DOM Elements
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const questionTitle = document.getElementById('question-title');
const catMascot = document.getElementById('cat-mascot');
const eyesNormal = document.getElementById('cat-eyes-normal');
const eyesPleading = document.getElementById('cat-eyes-pleading');

const localVideo = document.getElementById('local-song-video');
const localVideoSource = document.getElementById('local-video-source');
const playPauseBtn = document.getElementById('play-pause-btn');
const vinylDisc = document.getElementById('vinyl-disc');
const playerStatusText = document.getElementById('player-status-text');

// Sync Vinyl & Button with Local Video Events
localVideo.addEventListener('play', () => {
  playPauseBtn.textContent = '⏸';
  vinylDisc.classList.add('playing');
  playerStatusText.textContent = "Now playing • Listening together 💕";
});

localVideo.addEventListener('pause', () => {
  playPauseBtn.textContent = '▶';
  vinylDisc.classList.remove('playing');
  playerStatusText.textContent = "Paused • Click ▶ to play";
});

localVideo.addEventListener('ended', () => {
  playPauseBtn.textContent = '▶';
  vinylDisc.classList.remove('playing');
  playerStatusText.textContent = "Finished • Click ▶ to replay";
});

localVideo.addEventListener('error', () => {
  playerStatusText.textContent = "No default video found • Choose a video in Customize";
});

playPauseBtn.addEventListener('click', () => {
  if (localVideo.paused) {
    localVideo.play().catch(() => {
      playerStatusText.textContent = "Choose a video file in ⚙️ Customize first";
    });
  } else {
    localVideo.pause();
  }
});

// Render Content from State
function renderContent() {
  questionTitle.textContent = noClickCount === 0
    ? appData.question
    : noPhrases[Math.min(noClickCount - 1, noPhrases.length - 1)];

  document.getElementById('yes-title').innerHTML = `${appData.yesHeader} <span class="heart-beat">💕</span>`;
  document.getElementById('display-song-title').textContent = appData.songTitle;
  document.getElementById('display-song-artist').textContent = appData.songArtist;
  document.getElementById('vinyl-label-text').textContent = appData.songTitle;
  document.getElementById('display-letter-body').textContent = appData.letter;

  // Update Local Video Source
  const activeVideoSrc = appData.videoSrc || DEFAULT_DATA.videoSrc;
  if (localVideoSource.getAttribute('src') !== activeVideoSrc) {
    localVideo.pause();
    localVideoSource.setAttribute('src', activeVideoSrc);
    localVideo.load();
  }

  // Render Polaroid Memories
  const grid = document.getElementById('polaroid-grid');
  grid.innerHTML = '';
  appData.memories.forEach((mem) => {
    const card = document.createElement('div');
    card.className = 'polaroid-card';
    if (mem.image) {
      card.innerHTML = `
        <img src="${mem.image}" alt="Memory" class="polaroid-img" />
        <p class="polaroid-caption">${mem.caption}</p>
      `;
    } else {
      card.innerHTML = `
        <div class="polaroid-img">${mem.emoji}</div>
        <p class="polaroid-caption">${mem.caption}</p>
      `;
    }
    grid.appendChild(card);
  });
}

// NO Button Click Handler
btnNo.addEventListener('click', () => {
  noClickCount++;

  questionTitle.textContent = noPhrases[Math.min(noClickCount - 1, noPhrases.length - 1)];
  eyesNormal.style.display = 'none';
  eyesPleading.style.display = 'block';
  catMascot.style.transform = `scale(${Math.max(0.75, 1 - noClickCount * 0.04)})`;

  yesScale += 0.42;
  const newPaddingV = Math.min(20 + noClickCount * 14, 150);
  const newPaddingH = Math.min(54 + noClickCount * 28, 320);
  const newFontSize = Math.min(1.5 + noClickCount * 0.45, 5.2);

  btnYes.style.padding = `${newPaddingV}px ${newPaddingH}px`;
  btnYes.style.fontSize = `${newFontSize}rem`;

  noScale = Math.max(0.45, 1 - noClickCount * 0.11);
  btnNo.style.transform = `scale(${noScale})`;

  if (noClickCount >= 3) {
    btnNo.style.position = 'fixed';
    const maxX = window.innerWidth - 90;
    const maxY = window.innerHeight - 60;
    const randX = Math.max(20, Math.min(maxX, window.innerWidth - 110 - (noClickCount % 3) * 40));
    const randY = Math.max(60, Math.min(maxY, window.innerHeight - 80 - (noClickCount % 2) * 35));
    btnNo.style.left = `${randX}px`;
    btnNo.style.top = `${randY}px`;
  }
});

// Screen Navigation Helper
function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// YES Button Click Handler
btnYes.addEventListener('click', () => {
  btnNo.style.display = 'none';
  spawnHeartsBurst(28);
  switchScreen('screen-gifts');
});

// Gift Cards Navigation with Cute Pink Burst
document.querySelectorAll('.gift-card').forEach(card => {
  card.addEventListener('click', () => {
    const giftNum = card.getAttribute('data-gift');
    spawnHeartsBurst(12);
    switchScreen(`screen-gift-${giftNum}`);
  });
});

// Back Buttons
document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!localVideo.paused) {
      localVideo.pause();
    }
    switchScreen(btn.getAttribute('data-back'));
  });
});

// Floating Hearts Effect
function spawnHeartsBurst(count = 15) {
  const container = document.getElementById('hearts-container');
  const emojis = ['💕', '💖', '💗', '💓', '🌸'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      heart.style.left = `${Math.random() * 95}vw`;
      heart.style.animationDuration = `${3 + Math.random() * 2.5}s`;
      container.appendChild(heart);
      setTimeout(() => heart.remove(), 5500);
    }, i * 90);
  }
}

document.getElementById('send-kiss-btn').addEventListener('click', () => {
  spawnHeartsBurst(25);
});

// Customizer Modal Logic
const modal = document.getElementById('customizer-modal');
const videoFileInput = document.getElementById('input-video-file');
const selectedVideoName = document.getElementById('selected-video-name');

document.getElementById('customize-toggle').addEventListener('click', () => {
  pendingVideoUrl = null;
  pendingVideoName = null;
  videoFileInput.value = '';
  selectedVideoName.textContent = `Current video: ${appData.videoName || 'song.mp4'}`;

  document.getElementById('input-question').value = appData.question;
  document.getElementById('input-yes-header').value = appData.yesHeader;
  document.getElementById('input-song-title').value = appData.songTitle;
  document.getElementById('input-song-artist').value = appData.songArtist;
  document.getElementById('input-cap-1').value = appData.memories[0].caption;
  document.getElementById('input-cap-2').value = appData.memories[1].caption;
  document.getElementById('input-cap-3').value = appData.memories[2].caption;
  document.getElementById('input-letter').value = appData.letter;
  modal.classList.add('open');
});

document.getElementById('close-modal-btn').addEventListener('click', () => {
  modal.classList.remove('open');
});

// Handle Local Song Video Selection
videoFileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (pendingVideoUrl) {
    URL.revokeObjectURL(pendingVideoUrl);
  }
  pendingVideoUrl = URL.createObjectURL(file);
  pendingVideoName = file.name;
  selectedVideoName.textContent = `Selected: ${file.name}`;
});

// Handle Image Uploads for Polaroids
document.querySelectorAll('.photo-upload:not(#input-video-file)').forEach(input => {
  input.addEventListener('change', (e) => {
    const idx = Number(e.target.getAttribute('data-idx'));
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      appData.memories[idx].image = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
});

document.getElementById('save-custom-btn').addEventListener('click', () => {
  appData.question = document.getElementById('input-question').value || DEFAULT_DATA.question;
  appData.yesHeader = document.getElementById('input-yes-header').value || DEFAULT_DATA.yesHeader;
  appData.songTitle = document.getElementById('input-song-title').value || DEFAULT_DATA.songTitle;
  appData.songArtist = document.getElementById('input-song-artist').value || DEFAULT_DATA.songArtist;

  if (pendingVideoUrl) {
    appData.videoSrc = pendingVideoUrl;
    appData.videoName = pendingVideoName;
  }

  appData.memories[0].caption = document.getElementById('input-cap-1').value;
  appData.memories[1].caption = document.getElementById('input-cap-2').value;
  appData.memories[2].caption = document.getElementById('input-cap-3').value;
  appData.letter = document.getElementById('input-letter').value;

  // Avoid storing large blob/data URLs permanently in localStorage
  const dataToSave = {
    ...appData,
    videoSrc: appData.videoSrc && appData.videoSrc.startsWith('blob:') ? 'song.mp4' : appData.videoSrc
  };
  localStorage.setItem('loveSiteData_localVideo_v1', JSON.stringify(dataToSave));

  renderContent();
  modal.classList.remove('open');
});

document.getElementById('reset-defaults-btn').addEventListener('click', () => {
  localStorage.removeItem('loveSiteData_localVideo_v1');
  appData = structuredClone(DEFAULT_DATA);
  pendingVideoUrl = null;
  pendingVideoName = null;
  renderContent();
  modal.classList.remove('open');
});

// Initial Render
renderContent();