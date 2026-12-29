# Sourav Minhas portfolio

Run npm ci and npm run build, then open build/index.html to preview. Publish the contents of build/ to a static host. The site needs JavaScript.

With Node 22 or later, run npm ci and npm start. Visit http://127.0.0.1:3000. Changes under src/ rebuild while the server runs. Restart after changing public/ files. Stop the server before running npm test, which builds and checks local assets. npm run build creates the production version. npm run deploy publishes to the gh-pages branch of the configured Git origin.

Edit public/theme.css to change --font, --name-font, colours, or --scale (0.95 means 95%, 1 means 100%). For custom fonts, put licensed WOFF2 files under public/fonts and declare @font-face in theme.css. Rebuild after editing.

The original sections and their styles are in src/pages. The shared navigation and welcome animation are in src/components. src/layout.css handles the scrolling layout. The animated paths are in Home.js. Click the welcome screen to skip it. Click the name in the navigation bar for confetti.

## Animated edition

Run npm run preview to regenerate portfolio-preview.html for offline viewing. Deploy the build directory for separate, cacheable assets. Anton and Space Grotesk are bundled with their licenses under public/fonts. The display font uses --name-font and paragraphs use --font.

The navigation uses a short section entrance animation in src/App.js. Replace src/components/TorontoSky.js to change the mobile artwork. The styles for the angled navigation, portrait, cards, typography and motion are in src/motion.css. The original shape keyframes live in src/pages/home.css. Browser reduced-motion preferences skip the intro, section animations, typing and CSS motion. The theme switch and contact illustration use the original Lottie player.

Try the header name for confetti. Hover over the portrait for colour. Hover or keyboard-focus a project operating system icon for its tooltip.
