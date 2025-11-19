// Load pages data
let pagesData = {};

// Initialize the app
async function init() {
  try {
    const response = await fetch('pages.json');
    pagesData = await response.json();
    
    // Handle initial load and hash changes
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  } catch (error) {
    console.error('Error loading pages data:', error);
    document.getElementById('page-content').innerHTML = 
      '<p>Error loading content. Please ensure pages.json exists.</p>';
  }
}

// Handle routing based on hash
function handleRoute() {
  const hash = window.location.hash.slice(1); // Remove '#'
  const pageId = hash || getDefaultPage();
  loadPage(pageId);
}

// Get default page (first page alphabetically, or 'start' if it exists)
function getDefaultPage() {
  if (pagesData['start']) {
    return 'start';
  }
  const pageIds = Object.keys(pagesData);
  if (pageIds.length > 0) {
    return pageIds.sort()[0];
  }
  return null;
}

// Load and display a page
function loadPage(pageId) {
  const page = pagesData[pageId];
  
  if (!page) {
    document.getElementById('page-content').innerHTML = 
      '<p>Page not found. Please check the URL.</p>';
    document.getElementById('choices-container').innerHTML = '';
    return;
  }
  
  // Display page content
  document.getElementById('page-content').innerHTML = page.content;
  
  // Display choices
  const choicesContainer = document.getElementById('choices-container');
  choicesContainer.innerHTML = '';
  
  if (page.choices && page.choices.length > 0) {
    page.choices.forEach(choice => {
      const button = document.createElement('button');
      button.className = 'choice-button';
      button.textContent = choice.text;
      button.addEventListener('click', () => {
        window.location.hash = choice.target;
      });
      choicesContainer.appendChild(button);
    });
  } else {
    // No choices - end of adventure
    const endMessage = document.createElement('p');
    endMessage.className = 'end-message';
    endMessage.textContent = 'The End';
    choicesContainer.appendChild(endMessage);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

