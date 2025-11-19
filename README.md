# The Cause

A static choose-your-path style wiki site. Constructed with markdown, published to pages.

## Features

- Markdown-based content in `/content` folder
- Wiki-style linking between pages
- Custom formatting for choose-your-path buttons
- Responsive design for mobile and desktop

## Setup

Create markdown files in the `/content` directory. Each file should contain:
   - The main prompt text
   - Choice links in the format: `[Choice Text](target-page.md)`

Example (`content/start.md`):
```markdown
You stand at a crossroads. Three paths stretch before you.

[Go North](north.md)
[Go East](east.md)
[Go South](south.md)
```

## Deployment

The site automatically deploys to GitHub Pages when you push to the `main` branch via GitHub Actions.

## Local Builds

Not necessary, but if you like.

1. Install dependencies:
```bash
npm install
```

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