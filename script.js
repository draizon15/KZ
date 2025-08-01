// REMOVE this line, it is not needed and may interfere
// onload = () => {
//     document.body.classList.remove("container");
// };

// Debug helper: show error message visibly
function showCassetteError(msg) {
  let err = document.getElementById('cassetteError');
  if (!err) {
    err = document.createElement('div');
    err.id = 'cassetteError';
    err.style.position = 'fixed';
    err.style.bottom = '12vh';
    err.style.left = '2vw';
    err.style.background = 'rgba(30,0,60,0.95)';
    err.style.color = '#fff';
    err.style.padding = '10px 18px';
    err.style.borderRadius = '8px';
    err.style.zIndex = 2000;
    err.style.fontSize = '1.1em';
    document.body.appendChild(err);
  }
  err.textContent = msg;
}

document.addEventListener('DOMContentLoaded', function() {
  // Cassette tape play/pause/restart logic
  const cassetteAudio = document.getElementById('cassetteAudio');
  const playBtn = document.getElementById('cassettePlay');
  const pauseBtn = document.getElementById('cassettePause');
  const restartBtn = document.getElementById('cassetteRestart');
  const leftReel = document.querySelector('.cassette-reel--left');
  const rightReel = document.querySelector('.cassette-reel--right');

  // Debug logging
  console.log('Cassette audio:', cassetteAudio);
  console.log('Play button:', playBtn);
  console.log('Pause button:', pauseBtn);
  console.log('Restart button:', restartBtn);
  if (!cassetteAudio || !playBtn || !pauseBtn || !restartBtn) {
    showCassetteError('Cassette player setup error: missing elements.');
    return;
  }

  function setReelSpin(spin) {
    leftReel.style.animationDuration = spin ? '1.2s' : '0s';
    rightReel.style.animationDuration = spin ? '1.2s' : '0s';
  }

  // Unlock audio on first user interaction (for iOS/Chrome)
  let cassetteUnlocked = false;
  function unlockCassetteAudio() {
    if (!cassetteUnlocked) {
      cassetteAudio.play().then(() => {
        cassetteAudio.pause();
        cassetteUnlocked = true;
        console.log('Cassette audio unlocked');
      }).catch((e) => {
        cassetteUnlocked = true;
        console.log('Cassette unlock error:', e);
      });
      window.removeEventListener('pointerdown', unlockCassetteAudio);
      window.removeEventListener('keydown', unlockCassetteAudio);
    }
  }
  window.addEventListener('pointerdown', unlockCassetteAudio);
  window.addEventListener('keydown', unlockCassetteAudio);

  playBtn.addEventListener('click', () => {
    cassetteAudio.play().then(() => {
      console.log('Cassette play: success');
    }).catch((err) => {
      showCassetteError('Audio playback failed. Please interact with the page first or check the audio file.');
      console.log('Cassette play error:', err);
    });
  });
  pauseBtn.addEventListener('click', () => {
    cassetteAudio.pause();
    console.log('Cassette paused');
  });
  restartBtn.addEventListener('click', () => {
    cassetteAudio.currentTime = 0;
    cassetteAudio.play().then(() => {
      console.log('Cassette restart: success');
    }).catch((err) => {
      showCassetteError('Audio playback failed. Please interact with the page first or check the audio file.');
      console.log('Cassette restart error:', err);
    });
  });
  cassetteAudio.addEventListener('play', () => {
    setReelSpin(true);
    console.log('Cassette event: play');
  });
  cassetteAudio.addEventListener('pause', () => {
    setReelSpin(false);
    console.log('Cassette event: pause');
  });
  cassetteAudio.addEventListener('ended', () => {
    setReelSpin(false);
    console.log('Cassette event: ended');
  });
  window.addEventListener('blur', () => {
    cassetteAudio.pause();
    console.log('Cassette event: blur (auto-pause)');
  });

  // Falling petals animation
  const petalsContainer = document.querySelector('.petals');
  const petalColors = ['#b2d8ff', '#a18cd1', '#6ec6ff', '#e3f0ff', '#4f8cff'];
  for (let i = 0; i < 24; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDelay = (Math.random() * 8) + 's';
    petal.style.background = petalColors[Math.floor(Math.random() * petalColors.length)];
    petalsContainer.appendChild(petal);
  }
  // Fireflies animation
  const firefliesContainer = document.querySelector('.fireflies');
  for (let i = 0; i < 18; i++) {
    const firefly = document.createElement('div');
    firefly.className = 'firefly';
    firefly.style.left = Math.random() * 100 + 'vw';
    firefly.style.top = (Math.random() * 60 + 30) + 'vh';
    firefly.style.animationDelay = (Math.random() * 8) + 's';
    firefliesContainer.appendChild(firefly);
  }
});
  