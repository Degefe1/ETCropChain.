# ET Crop Chain (React + Vite)

React (JSX) version of the ET Crop Chain website.

## Run on your computer
Requires Node.js 18 or newer.
```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # creates the production site in dist/
npm run preview    # test the built site
```

## Project structure
```
index.html
vite.config.js
package.json
src/
  main.jsx            starts React
  App.jsx             page layout, analytics and scroll effects
  data.js             crops, deck pictures and contact details (edit here)
  audio.js            Ethiopian classical-style sound (Web Audio)
  analytics.js        Google Analytics 4 (paste your G-XXXXXXXXXX ID)
  index.css           all styling
  assets/             photos and logo
  components/
    Header.jsx  Hero.jsx (3D card stack, 2-second changes)
    Products.jsx (swipeable product row)  Sections.jsx (standards, why, steps, about)
    Contact.jsx (WhatsApp inquiry form)   Footer.jsx  MusicButton.jsx
.github/workflows/deploy.yml   automatic GitHub Pages deployment
```

## Deploy on GitHub Pages
1. Create a new repository on GitHub and upload all of these files (or use `git push`). Keep the `.github` folder.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch now builds and publishes the site automatically. The address is `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Common edits
- Contact details, products and deck pictures: `src/data.js`
- Picture change speed: `DECK_MS` in `src/components/Hero.jsx`
- Visitor analytics: `GA_ID` in `src/analytics.js`
- Colours and fonts: `:root` variables at the top of `src/index.css`
