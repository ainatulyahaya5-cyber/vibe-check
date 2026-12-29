# VibeCheck — Discover Your Vibe!

A single-page, responsive website built with HTML, CSS and vanilla JavaScript ES modules.

## Run locally
1. Download and extract the `VibeCheck` folder.
2. Open the folder in Visual Studio Code.
3. Start a local server using the VS Code **Live Server** extension.
4. Open the local URL shown by Live Server. ES modules may not work reliably if you open `index.html` directly with `file://`.

## File ownership / group workflow

| Member | Files | Module |
|---|---|---|
| 1 | `index.html`, `css/style.css` | Homepage, navigation, shared design |
| 2 | `js/personality.js` | Personality quiz |
| 3 | `js/mood.js` | Mood checker |
| 4 | `js/music.js` | Music vibe |
| 5 | `js/challenge.js` | Random challenge, reflection and proof selection |
| 6 | `js/storage.js`, `js/results.js`, `js/app.js` | LocalStorage, profile card and integration |

All modules are loaded by `js/app.js`. Do not add separate `<script>` tags for each module in `index.html`.

## Shared integration rules
- Keep section IDs unchanged: `home`, `personality`, `mood`, `music`, `challenge`, `my-vibe`.
- Each module exports one `init...()` function and is imported by `app.js`.
- Shared data is stored through `getData()` and `saveData()` from `storage.js`.
- After a module changes saved data, dispatch `document.dispatchEvent(new CustomEvent("vibecheck:update"))` so the profile card refreshes.
- Use shared CSS classes such as `.module-card`, `.small-btn`, `.eyebrow`, `.hidden`, `.completed-tag`.
- Avoid editing another member's module file without discussing it first.

## What is saved?
The browser's LocalStorage stores personality result, latest mood, and challenge completion records. Data stays in that browser on that device. Clearing browser site data removes it.

**Proof upload note:** The challenge proof input currently selects an image and records its filename only. It does not upload the image to a server or permanently store the image. A backend or cloud-storage service would be needed for real uploads.

## Testing checklist
- [ ] Navigation links scroll to the correct section; mobile menu opens and closes.
- [ ] Personality quiz requires an answer before Next, supports Back, shows a result, and can be retaken.
- [ ] Refresh after the quiz; result remains in My Vibe.
- [ ] Each mood button displays the matching message and activity.
- [ ] Refresh after mood selection; latest mood remains in My Vibe.
- [ ] Each music category changes the playlist description and opens a YouTube search.
- [ ] Each challenge category generates a challenge; another challenge button changes it.
- [ ] Submit a challenge with and without a reflection / image selection.
- [ ] Refresh after completing a challenge; completed count remains.
- [ ] Test narrow mobile width and desktop width.
- [ ] Open browser DevTools Console and check for errors.

## Publish with GitHub Pages
1. Create a GitHub repository, for example `vibecheck`.
2. Upload the contents of this folder (make sure `index.html` is at repository root, not inside an extra nested folder).
3. Commit the files to the `main` branch.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for deployment and open the Pages URL shown in Settings → Pages.

## Important note for group collaboration
For fewer merge conflicts, assign each member their own module file. Member 1 owns shared HTML/CSS; other members should request any new section markup or shared styling from Member 1 before changing those files. Member 6 integrates imports and tests the combined website.
