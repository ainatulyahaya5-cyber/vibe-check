// Ahli 5: Random Challenge module. Proof files are previewed locally and are not uploaded to a server.
import { getData, saveData } from "./storage.js";

const challenges = {
  Creative:["Draw your dream café in 5 minutes.","Create a mini playlist cover using 3 colours.","Write a 4-line poem about your day.","Take a photo of something ordinary from a new angle."],
  "Self-Care":["Take a 10-minute break away from your screen.","Write down three things you appreciate today.","Prepare a drink and enjoy it without multitasking.","Tidy one small corner of your space."],
  Adventure:["Try a new walking route in a safe, familiar area.","Visit a place nearby that you have never explored.","Learn one interesting fact about a place you want to visit.","Try a new snack or drink."],
  Social:["Send a genuine appreciation message to someone.","Ask a friend how their week is going and listen.","Share a song that reminds you of someone.","Say hello and have a short chat with someone new."]
};
let selectedCategory = null;
let selectedChallenge = null;

export function initChallenge() {
  const categories = document.querySelector("#challengeCategories");
  const result = document.querySelector("#challengeResult");
  if (!categories || !result) return;
  categories.querySelectorAll("[data-category]").forEach(button => button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    const list = challenges[selectedCategory];
    selectedChallenge = list[Math.floor(Math.random() * list.length)];
    render();
  }));

  function render() {
    const data = getData();
    const alreadyDone = data.challengeHistory.some(item => item.category === selectedCategory && item.challenge === selectedChallenge);
    result.classList.remove("hidden");
    result.innerHTML = `<div class="eyebrow">${selectedCategory.toUpperCase()} CHALLENGE</div>
      <h3>Here's your little mission ✨</h3><p>${selectedChallenge}</p>
      <div class="challenge-actions"><button class="small-btn muted-btn" id="newChallenge">↻ Give me another</button>${alreadyDone ? '<span class="completed-tag">✓ Completed before</span>' : ""}</div>
      <label class="upload-label">📎 Add proof (optional) <input id="proofFile" type="file" accept="image/*"></label>
      <p id="proofName" class="tiny-note">Choose an image from your device if you want to keep a visual reminder. The file is not uploaded.</p>
      <textarea id="reflectionText" class="reflection" maxlength="500" placeholder="How did it go? Write a little reflection..."></textarea>
      <div class="challenge-actions"><button class="small-btn" id="submitChallenge">Submit & mark completed ✓</button></div>
      <div id="challengeFeedback" aria-live="polite"></div>`;
    result.querySelector("#newChallenge").addEventListener("click", () => {
      const alternatives = listWithoutCurrent(challenges[selectedCategory], selectedChallenge);
      selectedChallenge = alternatives[Math.floor(Math.random() * alternatives.length)] || selectedChallenge;
      render();
    });
    result.querySelector("#proofFile").addEventListener("change", event => {
      const file = event.target.files[0];
      result.querySelector("#proofName").textContent = file ? `Selected: ${file.name} (kept on this page only; not uploaded).` : "Choose an image from your device if you want to keep a visual reminder. The file is not uploaded.";
    });
    result.querySelector("#submitChallenge").addEventListener("click", () => {
      const reflection = result.querySelector("#reflectionText").value.trim();
      const file = result.querySelector("#proofFile").files[0];
      const history = getData().challengeHistory;
      const record = { category:selectedCategory, challenge:selectedChallenge, reflection, proofName:file ? file.name : "", completedAt:new Date().toISOString() };
      history.push(record);
      saveData({ challengeHistory:history, latestChallenge:record });
      result.querySelector("#challengeFeedback").innerHTML = `<p class="completed-tag">✓ Challenge completed! Proud of you for showing up.</p>`;
      document.dispatchEvent(new CustomEvent("vibecheck:update"));
    });
  }
}
function listWithoutCurrent(list, current) { return list.filter(item => item !== current); }
