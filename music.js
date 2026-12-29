// Ahli 4: Music Vibe module.
const musicData = {
  Happy:{emoji:"☀️",title:"Happy Vibes",copy:"Bright tunes for sunny moments, good news and little celebrations.",search:"happy feel good pop playlist"},
  Chill:{emoji:"☁️",title:"Chill Vibes",copy:"Soft sounds for slow mornings, quiet evenings and taking it easy.",search:"chill lofi relaxing playlist"},
  Sad:{emoji:"🌧️",title:"Soft & Sad Vibes",copy:"Gentle songs for letting feelings flow and having a little moment.",search:"soft sad songs playlist"},
  Energetic:{emoji:"⚡",title:"Energetic Vibes",copy:"Big beats to get moving, feel motivated and bring the energy.",search:"energetic upbeat workout playlist"},
  Focus:{emoji:"🪴",title:"Focus Vibes",copy:"Background sounds to help you settle in and concentrate on one task.",search:"deep focus instrumental study playlist"}
};
export function initMusic() {
  const tabs = document.querySelector("#musicChoices");
  const result = document.querySelector("#musicResult");
  if (!tabs || !result) return;
  function show(vibe) {
    const data = musicData[vibe];
    tabs.querySelectorAll(".music-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.vibe === vibe));
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(data.search)}`;
    result.innerHTML = `<div class="music-disc"><span></span></div><div class="music-copy"><div class="eyebrow">${data.emoji} YOUR SOUNDTRACK</div><h3>${data.title}</h3><p>${data.copy}</p><a class="small-btn" href="${url}" target="_blank" rel="noopener noreferrer">Find your playlist ↗</a></div>`;
  }
  tabs.querySelectorAll("[data-vibe]").forEach(tab => tab.addEventListener("click", () => show(tab.dataset.vibe)));
  show("Happy");
}
