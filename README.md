# Linker

A content curation web app that displays saved links in a visual, "Apple News" style interface.

## Features

- **Responsive Masonry Grid**: 2-4 columns based on screen size
- **Visual Cards**: Each link displays source icon, feature image, and title
- **In-App Browsing**: Links open in a modal overlay (demo)
- **Infinite Scroll**: Automatically loads more content as you scroll
- **Source Filtering**: Filter by platform (X.com, Medium, YouTube, LinkedIn, Substack)
- **Dark/Light Mode**: Toggle or auto-detect system preference

## Quick Start

```bash
# Option 1: Python
python3 -m http.server 8080

# Option 2: Node.js
npx serve .

# Option 3: VS Code Live Server extension
```

Then open http://localhost:8080

## Project Structure

```
Linker/
├── index.html    # Main HTML structure
├── styles.css    # Styling with CSS variables for theming
├── data.js       # Mock data and source configurations
└── app.js        # Application logic
```

## Tech Stack

- Vanilla HTML5, CSS3, JavaScript (ES6+)
- No frameworks or build tools required
- Uses picsum.photos for placeholder images

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge)
