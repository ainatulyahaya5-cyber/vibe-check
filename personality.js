// Ahli 2: Personality Quiz module.
import { saveData } from "./storage.js";

const questions = [
  { q:"It's your free Saturday. What sounds best?", a:[
    ["Go out and explore somewhere new","E"],["Stay in and enjoy my own space","I"],["Plan a fun activity with friends","E"],["Do something creative by myself","I"]] },
  { q:"When a problem comes up, you usually...", a:[
    ["Think logically and find a practical fix","T"],["Consider how everyone might feel","F"],["Make a quick plan and take action","T"],["Talk it through with someone","F"]] },
  { q:"Your ideal day is...", a:[
    ["Planned out and organised","J"],["Spontaneous with room for surprises","P"],["A clear checklist and goals","J"],["Following whatever inspires me","P"]] },
  { q:"In a group project, you are often the one who...", a:[
    ["Shares ideas and gets everyone talking","E"],["Listens and thinks before speaking","I"],["Keeps the task structured","J"],["Brings creative alternatives","P"]] },
  { q:"Which compliment feels most like you?", a:[
    ["You're thoughtful and understanding","F"],["You're clever and objective","T"],["You're reliable and prepared","J"],["You're flexible and imaginative","P"]] }
];
const types = {
  "EJ": ["The Spark Starter","⚡","You bring energy, initiative and a can-do attitude. You enjoy making things happen and bringing people together."],
  "EP": ["The Free Spirit","🦋","You are curious, lively and open to new experiences. You love possibilities and enjoy going with the flow."],
  "IJ": ["The Quiet Achiever","🌙","You are thoughtful, focused and dependable. You like having a plan and doing things with care."],
  "IP": ["The Dreamy Creator","🎨","You are imaginative, independent and reflective. You value personal space and enjoy exploring ideas."],
  "ET": ["The Bold Thinker","🚀","You are action-oriented and practical. You enjoy solving problems and turning ideas into clear next steps."],
  "IF": ["The Gentle Soul","🌷","You are considerate, observant and guided by what matters to you. You notice the little things around you."],
  "IT": ["The Curious Mind","🔎","You are analytical, independent and naturally curious. You enjoy understanding how things work."],
  "EF": ["The Sunshine Friend","☀️","You are warm, expressive and people-focused. You bring encouragement and connection to the people around you."]
};

export function initPersonality() {
  const area = document.querySelector("#quizArea");
  if (!area) return;
  let current = 0;
  let answers = [];
  const progressText = document.querySelector("#quizProgressText");
  const progressPercent = document.querySelector("#quizProgressPercent");
  const progressBar = document.querySelector("#quizProgressBar");

  function updateProgress() {
    const percent = Math.round(((current + 1) / questions.length) * 100);
    progressText.textContent = `Question ${Math.min(current + 1, questions.length)} of ${questions.length}`;
    progressPercent.textContent = `${percent}%`;
    progressBar.style.width = `${percent}%`;
  }
  function render() {
    updateProgress();
    const item = questions[current];
    area.innerHTML = `<h3 class="question-title">${item.q}</h3>
      <div class="answer-list">${item.a.map((choice, index) =>
        `<button class="answer-option ${answers[current] === index ? "selected" : ""}" data-answer="${index}">${choice[0]}</button>`
      ).join("")}</div>
      <div class="quiz-actions">
        <button class="small-btn muted-btn" id="quizBack" ${current === 0 ? "disabled" : ""}>← Back</button>
        <button class="small-btn" id="quizNext" ${answers[current] === undefined ? "disabled" : ""}>${current === questions.length - 1 ? "See my result ✨" : "Next →"}</button>
      </div>`;
    area.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => {
      answers[current] = Number(button.dataset.answer);
      render();
    }));
    area.querySelector("#quizBack").addEventListener("click", () => { if (current > 0) { current--; render(); } });
    area.querySelector("#quizNext").addEventListener("click", () => {
      if (answers[current] === undefined) return;
      if (current < questions.length - 1) { current++; render(); } else showResult();
    });
  }
  function showResult() {
    const counts = { E:0, I:0, T:0, F:0, J:0, P:0 };
    answers.forEach((answer, index) => counts[questions[index].a[answer][1]]++);
    const energy = counts.E >= counts.I ? "E" : "I";
    const decision = counts.T >= counts.F ? "T" : "F";
    const lifestyle = counts.J >= counts.P ? "J" : "P";
    const key = energy + lifestyle;
    const fallbackKey = energy + decision;
    const type = types[key] || types[fallbackKey] || types.IP;
    const result = { name:type[0], emoji:type[1], description:type[2], code:energy+decision+lifestyle, date:new Date().toISOString() };
    saveData({ personality: result });
    progressText.textContent = "Quiz completed!";
    progressPercent.textContent = "100%";
    progressBar.style.width = "100%";
    area.innerHTML = `<div class="result-emoji">${result.emoji}</div><div class="eyebrow">YOUR VIBECHECK RESULT</div>
      <h3 class="result-title">${result.name}</h3><p class="result-copy">${result.description}</p>
      <p class="tiny-note">Your vibe code: ${result.code} · Just for fun, not a scientific personality assessment.</p>
      <div class="result-actions"><button class="small-btn" id="retakeQuiz">↻ Retake quiz</button><a class="small-btn muted-btn" href="#my-vibe">View my vibe card</a></div>`;
    area.querySelector("#retakeQuiz").addEventListener("click", () => { current = 0; answers = []; render(); });
    document.dispatchEvent(new CustomEvent("vibecheck:update"));
  }
  render();
}
