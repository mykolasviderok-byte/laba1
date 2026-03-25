const images = {
  play: "Polygon 1 (1).png",
  pause: "Vector (1).png",
};

function formatTime(sec) {
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" + s : s);
}

document.querySelectorAll(".bor").forEach((container) => {
  const audio = container.querySelector(".aud");
  const playBtn = container.querySelector(".play");
  const playImg = container.querySelector(".play-img");
  const seekBar = container.querySelector(".seek-bar");
  const zero = container.querySelector(".zero");
  const endLabel = container.querySelector(".enddddd");
  const volBar = container.querySelector(".vol");

  audio.addEventListener("loadedmetadata", () => {
    endLabel.innerText = formatTime(audio.duration);
  });

  if (audio.readyState >= 1) {
    endLabel.innerText = formatTime(audio.duration);
  }

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      playImg.src = images.pause;
    } else {
      audio.pause();
      playImg.src = images.play;
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      const position = (audio.currentTime / audio.duration) * 100;
      seekBar.value = position;
      zero.innerText = formatTime(audio.currentTime);
    }
  });

  seekBar.addEventListener("input", () => {
    let up = (seekBar.value * audio.duration) / 100;
    audio.currentTime = up;
  });

  volBar.addEventListener("input", () => {
    audio.volume = volBar.value / 100;
  });

  audio.addEventListener("ended", () => {
    playImg.src = images.play;
    seekBar.value = 0;
    zero.innerText = "0:00";
  });
});
