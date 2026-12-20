const song = document.getElementById('song');
const statusText = document.getElementById('musicStatus');
const countEl = document.getElementById('count');
const jaapButton = document.getElementById('jaapButton');
let count = 0;
let playbackStarted = false;
let nextSongCountAt = 0;
const countEverySeconds = 3; // One automatic jaap count for each 3 seconds of song playback.

function showCount() {
  countEl.textContent = String(count);
}

function incrementCount() {
  count += 1;
  showCount();
}

jaapButton.addEventListener('click', () => {
  incrementCount();
});

// Count automatically while the devotional song is playing. Pausing the song
// pauses the count as well; seeking does not create missed-count bursts.
song.addEventListener('timeupdate', () => {
  if (song.paused || !playbackStarted) return;
  while (song.currentTime >= nextSongCountAt) {
    incrementCount();
    nextSongCountAt += countEverySeconds;
  }
});

// Try autoplay when the page loads. Browsers may block audible autoplay.
async function tryStartSong() {
  if (playbackStarted) return;
  try {
    await song.play();
    playbackStarted = true;
    statusText.textContent = 'NOW PLAYING • SHRI RAM DEVOTIONAL';
  } catch (error) {
    statusText.textContent = 'TAP ANYWHERE TO START THE SONG';
  }
}

// A real user gesture is accepted by browsers as permission to play audio.
async function startAfterTap() {
  if (!playbackStarted) {
    try {
      await song.play();
      playbackStarted = true;
      statusText.textContent = 'NOW PLAYING • SHRI RAM DEVOTIONAL';
    } catch (error) {
      statusText.textContent = 'USE THE PLAYER PLAY BUTTON';
    }
  }
}
window.addEventListener('load', tryStartSong);
document.addEventListener('pointerdown', startAfterTap, { once: true });
document.addEventListener('keydown', startAfterTap, { once: true });

song.addEventListener('play', () => {
  if (!playbackStarted) {
    playbackStarted = true;
    count = 0;
    nextSongCountAt = song.currentTime;
    incrementCount(); // Start at 1 as soon as the song begins.
  }
  statusText.textContent = 'NOW PLAYING • SHRI RAM DEVOTIONAL';
});
song.addEventListener('pause', () => {
  statusText.textContent = 'DEVOTIONAL SONG PAUSED';
});
song.addEventListener('error', () => {
  statusText.textContent = 'AUDIO FILE COULD NOT BE LOADED';
});
