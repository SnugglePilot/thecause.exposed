# Choose Your Own Adventure Wiki Site

A static choose-your-own-adventure style wiki site that reads markdown files and presents them as an interactive adventure with clickable choices.

## Features

- Markdown-based content in `/content` folder
- Wiki-style linking between pages
- Choose-your-own-adventure presentation with large, touch-friendly buttons
- Automatic deployment to GitHub Pages via GitHub Actions
- Responsive design for mobile and desktop

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create markdown files in the `/content` directory. Each file should contain:
   - The main prompt text
   - Choice links in the format: `[Choice Text](target-page.md)`

Example (`content/start.md`):
```markdown
You stand at a crossroads. Three paths stretch before you.

[Go North](north.md)
[Go East](east.md)
[Go South](south.md)
```

## Building

Run the build script to generate the static site:
```bash
npm run build
```

The built site will be in the `/dist` directory.

## Local Preview

To preview the site locally:
```bash
npm run preview
```

## Deployment

The site automatically deploys to GitHub Pages when you push to the `main` branch via GitHub Actions.

To set up GitHub Pages:
1. Go to your repository Settings > Pages
2. Under "Source", select "GitHub Actions" (not "Deploy from a branch")
3. Push to `main` branch to trigger deployment

## Project Structure

```
/
├── content/          # Markdown files (your content)
├── src/              # Source files (HTML, CSS, JS)
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── scripts/          # Build scripts
│   └── build.js
├── dist/             # Generated static site (gitignored)
└── .github/workflows/
    └── deploy.yml    # GitHub Actions deployment
```

## How It Works

1. The build script (`scripts/build.js`) reads all `.md` files from `/content`
2. It parses markdown to HTML and extracts choice links
3. It generates a `pages.json` file with all page data
4. The frontend uses hash-based routing (`#page-name`) to navigate between pages
5. Each page displays its content and generates choice buttons dynamically

