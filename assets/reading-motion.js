"use strict";

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const visibleCovers = new Set();

function playCover(clip) {
  if (motionPreference.matches || navigator.connection?.saveData || document.hidden || !clip.paused || clip.error) return;
  if (!clip.src) clip.src = clip.dataset.src;
  if (clip.ended) clip.currentTime = 0;
  clip.play().catch(() => clip.classList.remove("is-playing"));
}

function syncVisibleCovers() {
  for (const clip of visibleCovers) {
    if (motionPreference.matches || document.hidden) clip.pause();
    else playCover(clip);
  }
}

const coverObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    const clip = entry.target;
    if (entry.intersectionRatio >= 0.5) {
      visibleCovers.add(clip);
      playCover(clip);
    } else {
      visibleCovers.delete(clip);
      clip.pause();
    }
  }
}, { threshold: [0, 0.5] }) : null;

for (const clip of document.querySelectorAll("video.reading-motion")) {
  if (!clip.canPlayType("video/mp4")) continue;
  clip.addEventListener("playing", () => clip.classList.add("is-playing"));
  for (const event of ["pause", "ended", "error"]) {
    clip.addEventListener(event, () => clip.classList.remove("is-playing"));
  }
  const link = clip.closest("a");
  link.addEventListener("pointerenter", () => playCover(clip));
  link.addEventListener("focus", () => playCover(clip));
  coverObserver?.observe(clip);
}

motionPreference.addEventListener("change", syncVisibleCovers);
document.addEventListener("visibilitychange", syncVisibleCovers);
