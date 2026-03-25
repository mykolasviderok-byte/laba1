let audio = document.getElementById("aud2");
let play = document.querySelector(".play2");
let playImg = document.querySelector(".play-img2");
let tim = document.getElementById("seek-bar2");
let zero = document.getElementById("zero2");
let en = document.getElementById("enddddd2");
let vol = document.getElementById("vol2");

const images = {
  play: "Polygon 1 (1).png",
  pause: "Vector (1).png",
};
function formatTime(sec) {
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60);
  let s2 = s;
  if (s < 10) {
    s2 = "0" + s;
  }
  return m + ":" + s2;
}

en.innerText = formatTime(audio.duration);

let index = 0;
play.addEventListener("click", () => {
  if (index === 0) {
    audio2.play();
    playImg.src = images.pause;
    ++index;
  } else if (index == 1) {
    audio2.pause();
    playImg.src = images.play;
    --index;
  }
});
audio.addEventListener("timeupdate", () => {
  const position = (audio.currentTime / audio.duration) * 100;
  tim.value = position;
  zero.innerText = formatTime(audio.currentTime);
});
tim.addEventListener("input", () => {
  let upd = (tim.value * audio.duration) / 100;
  audio.currentTime = upd;
});
audio.addEventListener("ended", () => {
  index = 0;
  playImg.src = images.pause;
  tim.value = 0;
});

vol.addEventListener("input", () => {
  audio.volume = vol.value / 100;
});
