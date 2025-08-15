// ------------------ SONGS LIST---------------------
const songs = [
  {
    title: 'Jolene',
    artist: 'Dolly Parton',
    cover: './images/cover-1.webp',
    audioSrc: './audio/Dolly_Parton_feat._Maneskin_-_Jolene.mp3'
  },
  {
    title: 'Born To Die(Remix 2024)',
    artist: 'Eminem ft. Lana Del Rey',
    cover: './images/cover-2.webp',
    audioSrc: './audio/Eminem_ft._Lana_Del_Rey_-_Born_To_Die_Remix_2024).mp3'
  },
  {
    title: 'Over the Rainbow',
    artist: 'Frank Sinatra',
    cover: './images/cover-3.webp',
    audioSrc: './audio/Frank_Sinatra_-_Over_the_Rainbow.mp3'
  },
  {
    title: 'Wrecking Ball',
    artist: 'Miley Cyrus',
    cover: './images/cover-4.webp',
    audioSrc: './audio/Miley_Cyrus_-_Wrecking_Ball.mp3'
  },
  {
    title: 'Desert Rose',
    artist: 'Sting',
    cover: './images/cover-5.webp',
    audioSrc: './audio/Sting_-_Desert_Rose.mp3'
  },
];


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
    const song = songs[currentSongIndex];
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
      index = songs.length - 1;
    }
    if (index >= songs.length) {
      index = 0;
    }
  }

  currentSongIndex = index;

  const song = songs[currentSongIndex];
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
  if (songs.length <= 1) return;
  const availableIndexes = songs.map((_, i) => i).filter(i => i !== currentSongIndex);
  const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
  setTrack(randomIndex);
}


audioPlayer.addEventListener('ended', () => {
  if (isRepeat) {
    audioPlayer.currentTime = 0;
    audioPlayer.play();
  } else if (isMix) {
    if (songs.length <= 1) {
      audioPlayer.currentTime = 0;
      audioPlayer.play();
      return;
    }

    const availableIndexes = [];
    for (let i = 0; i < songs.length; i++) {
      if (i !== currentSongIndex) {
        availableIndexes.push(i);
      }
    }

    // Выбираем случайный из доступных
    const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    setTrack(randomIndex);
  } else {
    // Обычный режим
    const nextIndex = currentSongIndex === null ? 0 : (currentSongIndex + 1) % songs.length;
    setTrack(nextIndex);
  }
});

