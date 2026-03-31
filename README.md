# Radia Ruggieri - Therapist Website

A professional website for psychodynamic counsellor and psychotherapist Radia Ruggieri, built with React and TypeScript.

## Features

- **3 Main Pages**:
  - Homepage with professional information and services overview
  - About Me page with detailed background and specializations
  - Contact page with contact form and practice information

- **Modern Tech Stack**:
  - React 18 with TypeScript
  - React Router for navigation
  - Plain CSS for styling (no external UI libraries)
  - Yarn package manager

- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Vibrant Theme**: Easily customizable CSS custom properties for theme changes
- **Professional Content**: Placeholder content ready for customization

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- Yarn package manager

### Installation

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Start the development server:

   ```bash
   yarn start
   ```

   The app will open in your browser at [http://localhost:3000](http://localhost:3000).
   If port 3000 is busy, it will automatically use the next available port.

3. Build for production:
   ```bash
   yarn build
   ```

## Available Scripts

- `yarn start` - Runs the development server with hot reloading
- `yarn build` - Creates an optimized production build
- `yarn test` - Launches the test runner
- `yarn eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Header.css
│   ├── Footer.tsx      # Site footer
│   └── Footer.css
├── pages/              # Main page components
│   ├── HomePage.tsx    # Landing page
│   ├── HomePage.css
│   ├── AboutPage.tsx   # About me page
│   ├── AboutPage.css
│   ├── ContactPage.tsx # Contact form page
│   └── ContactPage.css
├── App.tsx             # Main app component with routing
├── App.css             # Main app styles
├── index.tsx           # Application entry point
└── index.css           # Global styles and CSS variables
```

## Customization

### Theme Colors

The website uses CSS custom properties for easy theme customization. Edit the `:root` section in `src/index.css`:

```css
:root {
  --primary-color: #4a90e2; /* Main brand color */
  --secondary-color: #7b68ee; /* Secondary accent */
  --accent-color: #50c878; /* Call-to-action color */
  --text-color: #333; /* Main text color */
  --text-light: #666; /* Secondary text */
  --background-color: #f8f9fa; /* Page background */
  --card-background: #ffffff; /* Card/section background */
}
```

### Content Updates

1. **Personal Information**: Update placeholder text in all page components
2. **Contact Details**: Replace placeholder contact information in `ContactPage.tsx` and `Footer.tsx`
3. **Professional Photo**: Replace placeholder image divs with actual professional photos
4. **Services**: Customize the services offered in `HomePage.tsx`
5. **Credentials**: Update education and licensing information in `AboutPage.tsx`

### Adding Images

Replace placeholder image divs with actual images:

1. Add image files to `public/images/` directory
2. Replace placeholder divs with `<img>` tags
3. Update styles as needed

## Deployment

The built application can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your repository for automatic deployments
- **GitHub Pages**: Use the `build` folder contents
- **Traditional Hosting**: Upload `build` folder contents to web server

## Support

This is a custom-built website. For modifications or updates, contact the development team or refer to the React documentation for guidance on making changes.

## Technologies Used

- [React](https://reactjs.org/) - Frontend framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [React Router](https://reactrouter.com/) - Client-side routing
- [Create React App](https://create-react-app.dev/) - Build tool and development server
- [Yarn](https://yarnpkg.com/) - Package manager

## Professional Content

This website features real information about Radia Ruggieri's psychodynamic therapy practice, including:

- **Multilingual Services**: Therapy available in English, French, Spanish, and Arabic
- **Multiple Locations**: Practice locations in Hertford, Letchworth, and London
- **Flexible Delivery**: Both in-person and online sessions available
- **Specialized Experience**: Over 15 years in educational management with insight into professional stress
- **Professional Credentials**: Registered Member of BACP (MBACP)
