# Portfolio React + Tailwind CSS

Modern portfolio website built with React, Vite, Tailwind CSS, and Framer Motion with multi-language support.

## 🚀 Features

- ✨ **Multi-language Support** - English & Indonesian with i18next
- 🌓 **Dark/Light Mode** - Theme switching with smooth transitions
- 🎨 **Modern UI/UX** - Mac-style design elements with glassmorphism
- 🎬 **Smooth Animations** - Powered by Framer Motion
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🎯 **Active Section Tracking** - Auto-highlight navigation on scroll
- 📊 **Scroll Progress Bar** - Visual indicator at the top
- 🚀 **Fast Performance** - Built with Vite for instant HMR
- ♿ **Accessibility** - Semantic HTML and ARIA labels
- 🎭 **Project Showcase** - Modal-based details with S.T.A.R method
- 📮 **Contact Section** - Direct email integration
- 🔝 **Scroll to Top** - Floating button for easy navigation

## 📁 Project Structure

```
portofolio-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation with scroll tracking & theme toggle
│   │   ├── Hero.jsx            # Hero section with skills & social links
│   │   ├── Projects.jsx        # Mac-style project cards with modal
│   │   ├── TechStack.jsx       # Technology stack showcase
│   │   ├── WorkPhilosophy.jsx  # Work philosophy section
│   │   ├── Contact.jsx         # Contact information & CTA
│   │   └── Footer.jsx          # Footer with animations & social links
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark/Light mode context
│   ├── data/
│   │   ├── projects.js         # Project data with S.T.A.R method
│   │   ├── skills.js           # Skills data
│   │   ├── techStack.js        # Tech stack categories
│   │   ├── workPhilosophy.js   # Work philosophy items
│   │   └── social.js           # Navigation & social links
│   ├── hooks/                  # Custom React hooks (if any)
│   ├── i18n/
│   │   ├── config.js           # i18next configuration
│   │   └── locales/
│   │       ├── en.json         # English translations
│   │       └── id.json         # Indonesian translations
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles with Tailwind
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd portofolio-react
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Application will run at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

## 📦 Tech Stack

### Core
- **React 18.2** - UI library
- **Vite 5** - Build tool
- **Tailwind CSS 3.3** - Utility-first CSS framework

### Animations & Interactions
- **Framer Motion 11** - Animation library
- **Lucide React 0.263** - Icon library

### Features
- **i18next** - Internationalization framework
- **react-i18next** - React bindings for i18next

## 🎨 Key Features Explained

### 1. **Multi-language Support**
Switch between English and Indonesian seamlessly. Translations are stored in `src/i18n/locales/`.

```javascript
// Add new translations in locales/*.json
{
  "hero.title": "Your Title",
  "hero.subtitle": "Your subtitle"
}
```

### 2. **Dark/Light Mode**
Theme preference is saved to localStorage and respects system preferences.

```javascript
// Usage in components
const { isDark, toggleTheme } = useTheme();
```

### 3. **Scroll Progress Indicator**
Visual feedback showing how far user has scrolled through the page.

### 4. **Active Section Tracking**
Navigation automatically highlights the current section based on scroll position.

### 5. **Mac-style Design**
- Window control buttons (red, yellow, green)
- Glassmorphism effects
- Smooth shadows and borders
- Rounded corners

### 6. **Project Modal with S.T.A.R Method**
Projects are displayed using the S.T.A.R method:
- **S**ituation - Context and background
- **T**ask - Objectives and goals
- **A**ction - Implementation details
- **R**esult - Outcomes and impact

## 📝 Customization Guide

### Update Personal Information

#### 1. Projects (`src/data/projects.js`)
```javascript
{
  id: 1,
  title: "Project Name",
  shortDesc: "Brief description",
  description: {
    situation: "Context...",
    task: "Objectives...",
    action: "Implementation...",
    result: "Outcomes..."
  },
  tags: ["React", "Node.js"],
  icon: "IconName", // Lucide icon name
  liveLink: "https://...",
  githubLink: "https://..."
}
```

#### 2. Tech Stack (`src/data/techStack.js`)
Update your technology stack with categories.

#### 3. Translations (`src/i18n/locales/`)
Edit `en.json` and `id.json` for both languages.

#### 4. Social Links (`src/data/social.js`)
Update navigation links and social media URLs.

### Customize Colors

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      dark: {
        900: '#0f172a',
        800: '#1e293b',
      },
      // Add your custom colors
    }
  }
}
```

## 🎬 Animation Examples

All animations use Framer Motion. Example usage:

```javascript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Your content
</motion.div>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

All components are fully responsive with mobile-first approach.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder
```

### GitHub Pages
Add to `package.json`:
```json
"homepage": "https://username.github.io/repo-name"
```

## 🔧 Environment Variables

Create `.env` file if needed:
```env
VITE_API_URL=your_api_url
VITE_EMAIL_SERVICE=your_email_service
```

## 💡 Development Tips

1. **Theme Development**: Use browser DevTools to test dark/light modes
2. **i18n Keys**: Keep translation keys organized and consistent
3. **Component Testing**: Test all components in both themes
4. **Image Optimization**: Compress images before adding to project
5. **Performance**: Use React DevTools Profiler to identify bottlenecks

## 🐛 Troubleshooting

### Animations not working?
- Ensure Framer Motion is installed: `npm install framer-motion`
- Check console for errors

### Theme not persisting?
- Verify localStorage is enabled in browser
- Check ThemeContext implementation

### Translations not showing?
- Verify JSON syntax in locale files
- Check i18next configuration

## 📄 License

MIT License - Feel free to use this for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**Asyroful Munna**
- GitHub: [@asyroful](https://github.com/asyroful)
- LinkedIn: [Muhammad Asyroful Munna](https://linkedin.com/in/muhammad-asyroful-munna-1652a423a/)

---

⭐ Star this repo if you find it helpful! Happy coding! 🎉
