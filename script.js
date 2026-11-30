(() => {
  const stage = document.getElementById('stage');
  const replay = document.getElementById('replay');
  const outro = document.getElementById('outro');
  const portrait = document.getElementById('portrait');
  let outroTimer;

  portrait.addEventListener('error', () => {
    portrait.alt = 'ASHISH portrait image could not be loaded';
    portrait.style.display = 'none';
  });

  function play() {
    clearTimeout(outroTimer);
    outro.classList.remove('show');
    stage.classList.remove('playing');
    void stage.offsetWidth;
    stage.classList.add('playing');
    outroTimer = setTimeout(() => outro.classList.add('show'), 11200);
  }

  replay.addEventListener('click', play);
  play();
})();
