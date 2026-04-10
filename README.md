# Rayyan Balami - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. This portfolio showcases the work and skills of Rayyan Balami, a web developer and designer.

## 🚀 Features

- **Modern Stack**: Built with React 19, TypeScript, Vite, and Tailwind CSS v4
- **Responsive Design**: Fully responsive across all device sizes
- **Multi-page Navigation**: Clean routing with React Router DOM
- **Performance Optimized**: Fast loading with Vite build tool
- **Type Safety**: Full TypeScript support for better development experience
- **Clean Code**: ESLint configured for code quality and consistency

## 📁 Project Structure

```
rayyan-portfolioV2/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components (Home, About, Projects, Contact)
│   ├── data/          # Static data and content
│   ├── hooks/         # Custom React hooks
│   ├── types/         # TypeScript type definitions
│   ├── App.tsx        # Main application component with routing
│   ├── main.tsx       # Application entry point
│   └── index.css      # Global styles
├── public/            # Static assets (images, icons)
├── index.html         # HTML template
└── package.json       # Dependencies and scripts
```

## 🛠️ Technologies Used

- **React 19** - Frontend library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **ESLint** - Code linting and quality

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/satish-sendr/rayyan-portfolioV2.git
   cd rayyan-portfolioV2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## 📱 Pages

- **Home/About** - Introduction and personal information
- **Projects** - Portfolio projects showcase
- **Contact** - Contact information and form

## 🎨 Styling

This project uses **Tailwind CSS v4** with the new `@tailwindcss/vite` plugin for optimal performance. The design follows modern principles with:
- Responsive breakpoints
- Consistent color scheme
- Smooth animations and transitions
- Accessible UI components

## 🔧 Development

### Code Quality
- ESLint configured with TypeScript support
- React Hooks and Refresh plugins
- Type-aware linting rules

### TypeScript Configuration
- Separate configs for app and node environments
- Strict type checking enabled
- Path aliases for cleaner imports

## 📦 Building for Production

To create a production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory, ready to be deployed to any static hosting service.

## 🚀 Deployment

This project can be deployed to various platforms:

- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **GitHub Pages**: Configure `vite.config.ts` for base path

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Rayyan Balami**
- Web Developer & Designer
- Portfolio: [Live Demo](#)
- GitHub: [@satish-sendr](https://github.com/satish-sendr)

---

*Built with ❤️ using modern web technologies*
