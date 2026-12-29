// Ahli 3: Mood Checker module.
import { saveData } from "./storage.js";

const moodMessages = {
  Happy:["Keep that sunshine going! ☀️","Share a smile, take a photo of something lovely, or tell someone good news."],
  Sad:["It's okay not to feel okay. 💗","Give yourself a little kindness. Drink some water, rest, or talk to someone you trust."],
  Tired:["You deserve a pause. 🫧","Take a screen break, stretch gently, or close your eyes for five minutes."],
  Stressed:["One thing at a time. 🌿","Write down your next small step, take a few slow breaths, and focus only on what you can do now."],
  Excited:["Your energy is contagious! ✨","Use that spark: start a creative idea, make a plan, or share your excitement with a friend."],
  Calm:["Stay in your peaceful moment. 🌙","Enjoy a quiet playlist, journal a thought, or spend a few minutes outside."]
};
export function initMood() {
  const choices = document.querySelector("#moodChoices");
  const result = document.querySelector("#moodResult");
  if (!choices || !result) return;
  choices.querySelectorAll("[data-mood]").forEach(button => button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    choices.querySelectorAll(".mood-option").forEach(item => item.classList.toggle("selected", item === button));
    const [message, activity] = moodMessages[mood];
    result.classList.remove("hidden");
    result.innerHTML = `<div class="eyebrow">YOUR MOOD CHECK-IN</div><h3>${message}</h3><p><b>${mood} mood:</b> ${activity}</p><p class="tiny-note">Your feelings are valid. This is a light self-reflection feature, not mental-health advice.</p>`;
    saveData({ mood: { name:mood, message, date:new Date().toISOString() } });
    document.dispatchEvent(new CustomEvent("vibecheck:update"));
  }));
}
