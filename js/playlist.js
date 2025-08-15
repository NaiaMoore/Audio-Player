// ------------------ SONGS LIST---------------------
const songs2 = [
  {
    title: 'Love the Heartless',
    artist: 'Jelly Roll',
    cover: './images/cover-6.webp',
    audioSrc: './audio/Jelly_Roll_-_Love_the_Heartless.mp3'
  },
  {
    title: 'Nebyaspechna',
    artist: 'Nizkiz',
    cover: './images/cover-7.webp',
    audioSrc: './audio/Nizkiz_-_Nebyaspechna.mp3'
  },
  {
    title: 'Dreame',
    artist: 'Ozzi Osbourne',
    cover: './images/cover-8.webp',
    audioSrc: './audio/Ozzi_Osbourne_-_Dreame.mp3'
  },
  {
    title: 'Van Gog ',
    artist: 'Virginio Aiello on piano',
    cover: './images/cover-9.webp',
    audioSrc: './audio/Virginio_Aiello_on_piano_-_Van_Gogh.mp3'
  },
  {
    title: 'Arka',
    artist: 'ZUI',
    cover: './images/cover-10.webp',
    audioSrc: './audio/ZUI_-_Arka.mp3'
  },
];
const currentSongs = songs2


// --------------------------MINI PLAYER OPEN---------------------
const songsItem = document.querySelectorAll('.song-button');
const smallPlayer = document.getElementById('small');
Array.from(songsItem).forEach(button => {
  button.addEventListener('click', () => {
    smallPlayer.style.transform = 'translateY(0)';
  });
})

const audioPlayer = document.getElementById('audio-player');
audioPlayer.volume = 0.2;

const miniPlayer = {
  cover: document.querySelector('.small-player  .player-cover'),
  title: document.querySelector('.small-player .player-title'),
  artist: document.querySelector('.small-player .player-artist'),
  playBtn: document.querySelector('.small-player .play-btn'),
  pauseBtn: document.querySelector('.small-player .pause-btn')
};

const fullPlayer = {
  cover: document.querySelector('.full-player  .player-cover'),
  title: document.querySelector('.full-player .player-title'),
  artist: document.querySelector('.full-player .player-artist'),
  playBtn: document.querySelector('.full-player .play-btn'),
  pauseBtn: document.querySelector('.full-player .pause-btn')
};

// ------------------FULL PLAYER OPEN/CLOSE---------------------
const miniPlayerLeft = document.querySelector('.song-small-player .song-left');
const fullCloseBtn = document.querySelector('.full-close');
const full = document.getElementById('full');

miniPlayerLeft.addEventListener('click', () => {
  full.style.transform = 'translateX(0)';
})
fullCloseBtn.addEventListener('click', () => {
  full.style.transform = 'translateX(100%)';
})
// ------------------ PROGRESS BAR---------------------
const progressContainer = document.querySelector('.progress-container');
const progress = document.querySelector('.progress');
const allTime = document.querySelector('.all-time');
const currentTimeEl = document.querySelector('.current-time');

function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updateProgress(e) {
  const { duration, currentTime } = e.target;

  if (duration) {
    const progressPercents = (currentTime / duration) * 100;
    progress.style.width = `${progressPercents}%`;

    currentTimeEl.textContent = formatTime(currentTime);
    allTime.textContent = formatTime(duration);
  }
}

audioPlayer.addEventListener('timeupdate', updateProgress);

// ---------------------SET PROGRESS-----------------------------------
function setProgress(e) {
  const width = this.clientWidth;
  const clickProgress = e.offsetX;
  const duration = audioPlayer.duration;
  audioPlayer.currentTime = (clickProgress / width) * duration

}
progressContainer.addEventListener('click', setProgress);

// ------------------ PLAYER PLAYING-----------------------------
let currentSongIndex = null;

function updatePlayer(song) {
  miniPlayer.cover.src = song.cover;
  miniPlayer.title.textContent = song.title;
  miniPlayer.artist.textContent = song.artist;

  fullPlayer.cover.src = song.cover;
  fullPlayer.title.textContent = song.title;
  fullPlayer.artist.textContent = song.artist;

  audioPlayer.src = song.audioSrc;
};

function togglePlayPause(isPlaying) {
  const displayPlay = isPlaying ? 'none' : 'block';
  const displayPause = isPlaying ? 'block' : 'none';

  miniPlayer.playBtn.style.display = displayPlay;
  miniPlayer.pauseBtn.style.display = displayPause;

  fullPlayer.playBtn.style.display = displayPlay;
  fullPlayer.pauseBtn.style.display = displayPause;
};

songsItem.forEach((item, index) => {
  item.addEventListener('click', () => {
    if (currentSongIndex === index && !audioPlayer.paused) {
      audioPlayer.pause();
      return;
    }
    currentSongIndex = index;
    const song = currentSongs[currentSongIndex];
    updatePlayer(song);
    audioPlayer.play();
  });
});


[miniPlayer.pauseBtn, fullPlayer.pauseBtn].forEach(btn => {
  btn.addEventListener('click', () => {
    audioPlayer.pause();
  })
});

[miniPlayer.playBtn, fullPlayer.playBtn].forEach(btn => {
  btn.addEventListener('click', () => {
    audioPlayer.play();
  });
});

audioPlayer.addEventListener('play', () => togglePlayPause(true));
audioPlayer.addEventListener('pause', () => togglePlayPause(false));

// ------------------ CHANGE PLAYING---------------------
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const mixBtn = document.querySelector('.mix-btn');
const repeatBtn = document.querySelector('.repeat-btn');


function setTrack(index) {
  if (!isMix) {
    if (currentSongIndex === null) {
      index = 0; // Первый запуск - начинаем с первого трека
    }

    if (index < 0) {
      index = currentSongs.length - 1;
    }
    if (index >= currentSongs.length) {
      index = 0;
    }
  }

  currentSongIndex = index;

  const song = currentSongs[currentSongIndex];
  updatePlayer(song);
  audioPlayer.currentTime = 0;
  audioPlayer.play();
  togglePlayPause(true);
}

prevBtn.addEventListener('click', () => {
  if (isMix) {
    playRandomTrack();
  } else {
    setTrack(currentSongIndex - 1);
  }
});

nextBtn.addEventListener('click', () => {
  if (isMix) {
    playRandomTrack();
  } else {
    setTrack(currentSongIndex + 1);
  }
});

console.log(prevBtn);
// ------------------ REPEAT PLAYING---------------------
let isRepeat = false;
let isMix = false;

repeatBtn.addEventListener('click', () => {
  repeatBtn.classList.toggle('repeat-btn--active');
  isRepeat = repeatBtn.classList.contains('repeat-btn--active');
});

mixBtn.addEventListener('click', () => {
  mixBtn.classList.toggle('mix-btn--active');
  isMix = mixBtn.classList.contains('mix-btn--active');
  console.log(isMix);
})

function playRandomTrack() {
  if (currentSongs.length <= 1) return;
  const availableIndexes = currentSongs.map((_, i) => i).filter(i => i !== currentSongIndex);
  const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
  setTrack(randomIndex);
}


audioPlayer.addEventListener('ended', () => {
  if (isRepeat) {
    audioPlayer.currentTime = 0;
    audioPlayer.play();
  } else if (isMix) {
    if (currentSongs.length <= 1) {
      audioPlayer.currentTime = 0;
      audioPlayer.play();
      return;
    }

    const availableIndexes = [];
    for (let i = 0; i < currentSongs.length; i++) {
      if (i !== currentSongIndex) {
        availableIndexes.push(i);
      }
    }

    // Выбираем случайный из доступных
    const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    setTrack(randomIndex);
  } else {
    // Обычный режим
    const nextIndex = currentSongIndex === null ? 0 : (currentSongIndex + 1) % currentSongs.length;
    setTrack(nextIndex);
  }
});

