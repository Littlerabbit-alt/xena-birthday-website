# Xena's 27th Birthday Website

A mobile-first, three-stage birthday experience built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page structure and exact birthday/memory text
- `style.css` — dark-romance / royal-fantasy styling and responsive layout
- `script.js` — stage navigation, memory books, audio controls and celebration
- `assets/audio/` — place your recorded narration files here
- `assets/images/` — optional custom image assets

## Add narration recordings
The page expects these optional audio files:
- `assets/audio/summons.mp3`
- `assets/audio/warning.mp3`

If you do not add the files yet, the written narration remains visible and the website still works. Browsers may block automatic audio playback; visitors can use the replay controls after interacting with the page.

## Preview locally
Open `index.html` in a modern browser. For best results, use a local development server (for example, VS Code Live Server).

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder (not just the ZIP file) to the repository's main branch.
3. Make sure `index.html` is in the repository root.
4. In repository Settings, open Pages.
5. Choose deployment from the `main` branch and `/ (root)`, then save.
6. After GitHub Pages publishes, test the URL on a phone before making the QR code.

## Before sharing
- Add and test the audio recordings, if using them.
- Test all 12 books and verify the wording.
- Test the consent, library entry, Continue and replay controls on mobile.
- Confirm the final QR code points to the published GitHub Pages URL.

## Notes
The rose, smoke, library and cake are currently created with CSS/emoji-based visual elements so the first version works without external image files. These can be replaced with custom artwork later.
