# Rolodex App

A stunning 3D rolodex web application built with React and Vite. Experience the nostalgic feel of a physical rolodex with smooth card-flipping animations controlled by your mousewheel.

## Features

- 🎴 **3D Card Flipping** - Realistic rolodex card stack with perspective transforms
- 🖱️ **Mousewheel Navigation** - Scroll to flip through cards naturally
- 🔤 **Alphabetical Sorting** - Sort contacts by first name or last name
- 🔤 **Quick Alphabet Navigation** - Jump to any letter instantly
- 📇 **Vintage Aesthetic** - Beautiful cream-colored cards with retro typography
- 🗑️ **Easy Deletion** - Remove contacts with a single click
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Lightning Fast** - Built with Vite for optimal performance

## Features Overview

### 3D Rolodex Experience
Cards are stacked in 3D space and flip with smooth animations as you scroll. The active card is highlighted while others fade into the background, creating depth and focus.

### Mousewheel Control
Simply scroll up or down to flip through your contacts - just like turning the pages of a real rolodex!

### Alphabet Quick Navigation
Click on any letter in the sidebar to instantly jump to contacts starting with that letter.

### Add Contacts
Click the "+ Add Contact" button to open the form. Fill in first name, last name, and optional email, phone, and company details.

### Sort Options
Choose to sort your rolodex alphabetically by:
- First Name (A-Z)
- Last Name (A-Z)

When you switch sorting methods, the cards reorganize and reset to the first card.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deploying to Cloudflare Pages

### Method 1: Using Cloudflare Dashboard (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages:**
   - Log in to your [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Go to **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
   - Select your GitHub repository
   - Configure build settings:
     - **Framework preset:** Vite
     - **Build command:** `npm run build`
     - **Build output directory:** `dist`
   - Click **Save and Deploy**

3. Your site will be live at `https://your-project-name.pages.dev`

### Method 2: Using Wrangler CLI

1. **Install Wrangler:**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare:**
   ```bash
   wrangler login
   ```

3. **Build your project:**
   ```bash
   npm run build
   ```

4. **Deploy:**
   ```bash
   wrangler pages deploy dist
   ```

### Method 3: Direct Upload

1. Build your project:
   ```bash
   npm run build
   ```

2. Go to Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages** → **Upload assets**

3. Upload the entire `dist` folder

4. Your site will be deployed!

## Configuration for Cloudflare Pages

The app is configured to work out of the box with Cloudflare Pages. The `vite.config.js` is already set up correctly.

If you need to deploy to a subdirectory, update `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/your-subdirectory/', // Add this line
})
```

## Project Structure

```
rolodex-app/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies
```

## Technologies Used

- **React 18** - UI library
- **Vite 5** - Build tool and dev server
- **CSS3** - Styling with gradients and animations
- **Cloudflare Pages** - Deployment platform

## Technologies Used

- **React 18** - UI library with hooks for state management
- **Vite 5** - Next-generation build tool and dev server
- **CSS3** - 3D transforms, perspective, and smooth animations
- **Google Fonts** - League Spartan and Courier Prime typography
- **Cloudflare Pages** - Deployment platform

## Design Philosophy

This rolodex app combines vintage aesthetics with modern web technology:

- **Retro Typography** - Bold League Spartan headlines paired with classic Courier Prime monospace
- **Tactile Feel** - 3D card stacking creates depth and physicality
- **Natural Interaction** - Mousewheel scrolling mimics the mechanical action of a real rolodex
- **Warm Color Palette** - Cream, tan, and brown evoke aged paper and wood
- **Attention to Detail** - Subtle shadows, corner brackets, and texture overlays

## Keyboard & Mouse Controls

- **Scroll Up/Down** - Navigate through cards
- **Click Letter Buttons** - Jump to specific alphabetical section
- **Click Card** - View full contact details (active card only)
- **Click X Button** - Delete contact

## Customization

### Changing Colors

Edit the color scheme in `src/index.css` and `src/App.css`:

```css
/* Background gradient (index.css) */
background: linear-gradient(135deg, #d4a574 0%, #b8956a 100%);

/* Card color (App.css) */
.rolodex-card {
  background: #f5e6d3; /* Cream card color */
}

/* Dark accent color */
#2c1810 /* Used for text, buttons, borders */
```

### Changing Fonts

The app uses Google Fonts. To use different fonts, update the import in `App.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YOUR-FONT-HERE&display=swap');
```

Then update the font-family declarations throughout the CSS.

### Adjusting 3D Effect

Modify the perspective and card transforms in `App.css`:

```css
.rolodex-container {
  perspective: 1500px; /* Increase for less dramatic 3D */
}
```

### Adding More Fields

To add more contact fields, update the `formData` state in `App.jsx` and add corresponding form inputs and display elements.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
