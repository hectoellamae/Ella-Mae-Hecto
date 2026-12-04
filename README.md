# Ella Mae Hecto portfolio

Place the extracted project files at the root of the ellamaehecto repository, including .github/workflows/deploy.yml. Set Settings → Pages → Build and deployment → Source to GitHub Actions. Push to main. The deployment URL appears in the completed workflow.

Use Node 22 and pnpm 10.12.1. Run pnpm install --frozen-lockfile, then pnpm dev. Run pnpm build and pnpm preview to test the production output. The workflow publishes dist/.

Vite uses /ellamaehecto/ as its base. If the repository is renamed, update base in vite.config.js. Use / for a root-level custom domain. All six pages and the contact confirmation have physical HTML entry points for direct links and refreshes.

Edit src/content.json for experience, tools within role descriptions, case studies and the sample inventory. Edit src/App.jsx for page structure, navigation, headlines and contact actions. Styles are in src/index.css.
