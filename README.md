# Amaya's Living Little World 🍄💗

A mobile-first romantic character website made with HTML, CSS and vanilla JavaScript. It is designed for GitHub Pages and does not need a backend or build step.

## Files
- `index.html` — page structure
- `style.css` — pastel world, responsive layout and animations
- `script.js` — dialogue, blinking, expressions, speech, music toggle and interactions
- `assets/amaya-character.png` — generated character artwork

## Run locally
Open `index.html` in a browser. For speech synthesis, use a modern browser (Chrome is recommended) and allow audio after tapping a control.

## Publish on GitHub Pages
1. Create a new GitHub repository, e.g. `amaya-living-little-world`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the complete `assets` folder.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish; the URL will look like `https://YOUR-USERNAME.github.io/amaya-living-little-world/`.

## Replace the character
Replace `assets/amaya-character.png` with your updated transparent PNG, keeping the exact same filename. The page will automatically use it.

## Important animation note
The current artwork is a single illustrated character image. CSS adds breathing, body sway, blinking overlays, blush overlays, talking-mouth motion, and interaction reactions. These are lightweight visual effects, not a true separated-layer Live2D/Spine rig. For highly accurate eye, mouth, and hair motion, create a layered PSD/PNG character rig and connect it to a dedicated 2D rigging runtime.
