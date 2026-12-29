// Ahli 6: Main entry point. Imports and starts all six members' modules.
import { initPersonality } from "./personality.js";
import { initMood } from "./mood.js";
import { initMusic } from "./music.js";
import { initChallenge } from "./challenge.js";
import { initResults } from "./results.js";

function initNavigation() {
  const toggle = document.querySelector("#menuToggle");
  const nav = document.querySelector("#mainNav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    nav.querySelectorAll("a").forEach(item => item.classList.toggle("active", item === link));
  }));
}
function startVibeCheck() {
  initNavigation();
  initPersonality();
  initMood();
  initMusic();
  initChallenge();
  initResults();
  console.info("VibeCheck is ready ✨");
}
document.addEventListener("DOMContentLoaded", startVibeCheck);
