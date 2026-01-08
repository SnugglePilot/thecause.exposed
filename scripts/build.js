const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

// Configuration
const CONTENT_DIR = path.join(__dirname, '..', 'content');
const SRC_DIR = path.join(__dirname, '..', 'src');
const DIST_DIR = path.join(__dirname, '..', 'dist');

// Ensure dist directory exists
if (!fs.existsSync(DIST_DIR)) {
  fs.mkdirSync(DIST_DIR, { recursive: true });
}

// Parse markdown file and extract choices
function parseMarkdownFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath, '.md');
  
  // Extract choice links using regex: [Choice Text](target-page.md)
  const choiceRegex = /\[([^\]]+)\]\(([^)]+\.md)\)/g;
  const choices = [];
  let match;
  
  while ((match = choiceRegex.exec(content)) !== null) {
    const choiceText = match[1];
    const targetPage = match[2].replace('.md', '');
    choices.push({
      text: choiceText,
      target: targetPage
    });
  }
  
  // Remove choice links from content before converting to HTML
  // Use a fresh regex instance since the previous one's state was modified
  const contentWithoutChoices = content.replace(/\[([^\]]+)\]\(([^)]+\.md)\)/g, '');
  
  // Convert markdown to HTML
  const htmlContent = marked(contentWithoutChoices.trim());
  
  return {
    id: fileName,
    content: htmlContent,
    choices: choices
  };
}

// Build the site
function build() {
  console.log('Building site...');
  
  // Read all markdown files from content directory
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error(`Content directory not found: ${CONTENT_DIR}`);
    process.exit(1);
  }
  
  const markdownFiles = fs.readdirSync(CONTENT_DIR)
    .filter(file => file.endsWith('.md'))
    .map(file => path.join(CONTENT_DIR, file));
  
  if (markdownFiles.length === 0) {
    console.warn('No markdown files found in content directory');
  }
  
  // Parse all markdown files
  const pages = {};
  markdownFiles.forEach(filePath => {
    const page = parseMarkdownFile(filePath);
    pages[page.id] = page;
  });
  
  // Generate pages data JSON
  const pagesData = JSON.stringify(pages, null, 2);
  fs.writeFileSync(path.join(DIST_DIR, 'pages.json'), pagesData);
  
  // Copy HTML file
  const indexHtml = fs.readFileSync(path.join(SRC_DIR, 'index.html'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), indexHtml);
  
  // Copy JavaScript file
  const appJs = fs.readFileSync(path.join(SRC_DIR, 'app.js'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'app.js'), appJs);
  
  // Copy CSS file
  const stylesCss = fs.readFileSync(path.join(SRC_DIR, 'styles.css'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'styles.css'), stylesCss);

  // Create CNAME file for GitHub Pages custom domain
  fs.writeFileSync(path.join(DIST_DIR, 'CNAME'), 'thecause.exposed');

  console.log(`Built ${Object.keys(pages).length} pages`);
  console.log('Build complete!');
}

build();

