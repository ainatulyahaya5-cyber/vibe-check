// Ahli 6: Result Card / personal summary module.
import { getData } from "./storage.js";

export function renderProfile() {
  const target = document.querySelector("#profileSummary");
  if (!target) return;
  const data = getData();
  const personality = data.personality;
  const mood = data.mood;
  const completed = data.challengeHistory.length;
  target.innerHTML = `
    <div class="summary-tile"><span>🧩</span><small>YOUR PERSONALITY</small><b>${personality ? personality.name : "Not discovered yet"}</b></div>
    <div class="summary-tile"><span>🌈</span><small>LATEST MOOD</small><b>${mood ? mood.name : "Not checked in"}</b></div>
    <div class="summary-tile"><span>🎯</span><small>CHALLENGES DONE</small><b>${completed} completed</b></div>
    <div class="summary-tile"><span>💫</span><small>YOUR REMINDER</small><b>Keep being you.</b></div>`;
}
export function initResults() {
  const button = document.querySelector("#refreshProfile");
  button?.addEventListener("click", renderProfile);
  document.addEventListener("vibecheck:update", renderProfile);
  renderProfile();
}
