// script.js
const audio = document.getElementById('audio');
const playPauseButton = document.getElementById('play-pause');
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const seekBar = document.getElementById('seek-bar');
const trackTitle = document.getElementById('track-title');
const artistName = document.getElementById('artist-name');
const currentTime = document.getElementById('current-time');
const totalTime = document.getElementById('total-time');
const musicPlayer = document.querySelector('.music-player');

// Play/Pause functionality
playPauseButton.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playPauseButton.innerHTML = '<i class="fas fa-pause"></i>';
    musicPlayer.classList.add('playing');
  } else {
    audio.pause();
    playPauseButton.innerHTML = '<i class="fas fa-play"></i>';
    musicPlayer.classList.remove('playing');
  }
});

// Update seek bar as audio plays
audio.addEventListener('timeupdate', () => {
  seekBar.value = (audio.currentTime / audio.duration) * 100;
  currentTime.textContent = formatTime(audio.currentTime);
});

// Seek through the audio
seekBar.addEventListener('input', () => {
  const seekTime = (seekBar.value / 100) * audio.duration;
  audio.currentTime = seekTime;
});

// Format time in minutes:seconds
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Set total time when audio metadata is loaded
audio.addEventListener('loadedmetadata', () => {
  totalTime.textContent = formatTime(audio.duration);
});