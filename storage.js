// Ahli 6: centralised LocalStorage helpers. All modules use these functions.
const KEY = "vibecheck-data-v1";
const defaults = { personality: null, mood: null, challengeHistory: [], latestChallenge: null };

export function getData() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch (error) {
    console.warn("VibeCheck storage could not be read. Starting fresh.", error);
    return { ...defaults };
  }
}
export function saveData(patch) {
  const updated = { ...getData(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(updated)); }
  catch (error) { console.warn("VibeCheck could not save data:", error); }
  return updated;
}
export function clearData() {
  localStorage.removeItem(KEY);
}
