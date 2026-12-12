const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const player = document.getElementById("audioPlayer");
const playButton = document.getElementById("playButton");
const nowPlaying = document.getElementById("nowPlaying");
const trackNumber = document.getElementById("trackNumber");
const progressBar = document.getElementById("progressBar");
const tracks = [...document.querySelectorAll(".track")];
let activeTrack = document.querySelector(".track.active") || tracks[0];

function selectTrack(track, autoplay = true) {
  tracks.forEach((item) => item.classList.remove("active"));
  track.classList.add("active");
  activeTrack = track;
  nowPlaying.textContent = track.dataset.title;
  trackNumber.textContent = track.querySelector("span").textContent;
  player.src = track.dataset.file;
  player.load();
  if (autoplay) {
    player.play().catch((error) => {
      console.warn("Audio playback could not start:", error);
    });
  }
}

tracks.forEach((track) => {
  track.addEventListener("click", () => {
    if (track === activeTrack) {
      if (player.paused) {
        if (!player.src) {
          selectTrack(track);
        } else {
          player.play().catch((error) => {
            console.warn("Audio playback could not start:", error);
          });
        }
      } else {
        player.pause();
      }
    } else {
      selectTrack(track);
    }
  });
});

playButton.addEventListener("click", () => {
  if (!player.src) {
    selectTrack(activeTrack);
  } else if (player.paused) {
    player.play().catch((error) => {
      console.warn("Audio playback could not start:", error);
    });
  } else {
    player.pause();
  }
});

player.addEventListener("play", () => playButton.classList.add("playing"));
player.addEventListener("pause", () => playButton.classList.remove("playing"));
player.addEventListener("timeupdate", () => {
  progressBar.style.width = player.duration ? `${(player.currentTime / player.duration) * 100}%` : "0%";
});
player.addEventListener("ended", () => {
  const index = tracks.indexOf(activeTrack);
  selectTrack(tracks[(index + 1) % tracks.length]);
});
