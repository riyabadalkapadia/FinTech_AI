# AI Financial Behavior Intelligence Simulator

A premium, Awwwards-inspired React application that simulates financial behavior intelligence for customers and banks. This simulator provides interactive dashboards with glassmorphism UI, smooth animations, and real-time analytics to demonstrate AI-driven financial insights.

## 🚀 Features

### Core Functionality
- **Customer Dashboard**: Interactive simulation of individual financial behavior with transaction tracking, pattern detection, and personalized recommendations
- **Bank Dashboard**: Institutional analytics view with aggregated customer insights, risk assessment, and strategic recommendations
- **Real-time Simulation**: Dynamic data updates with AI-powered behavior analysis
- **Premium UI/UX**: Glassmorphism design with Framer Motion animations and video background

### Technical Highlights
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark/Light Mode**: Seamless theme switching with CSS custom properties
- **Video Background**: Integrated hero video with optimized loading
- **Type-Safe**: Full TypeScript implementation for reliability
- **Modern Build**: Vite-powered fast development and optimized production builds

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with custom properties and glassmorphism effects
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Icons**: Custom SVG icons

## 📁 Project Structure

```
FinTech_Project/
├── public/
│   ├── hero-video.mp4          # Background video for landing page
│   └── vite.svg               # Vite logo
├── src/
│   ├── components/
│   │   ├── App.tsx            # Main application component with routing
│   │   ├── LandingPage.tsx    # Hero section with video background
│   │   ├── CustomerDashboard.tsx  # Customer simulation interface
│   │   └── BankDashboard.tsx  # Bank analytics dashboard
│   ├── context/
│   │   └── SimulationContext.tsx  # State management for simulation data
│   ├── assets/                # Static assets (images, icons)
│   ├── App.css                # Global styles with themes and glassmorphism
│   ├── main.tsx               # Application entry point
│   └── vite-env.d.ts          # Vite type definitions
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
└── README.md                  # This file
```

## 🏗️ Architecture Overview

### Component Architecture
- **App.tsx**: Root component managing routing and theme state
- **LandingPage.tsx**: Marketing-focused entry point with video and animations
- **CustomerDashboard.tsx**: Interactive customer simulation with real-time updates
- **BankDashboard.tsx**: Analytics dashboard with data visualization
- **SimulationContext.tsx**: Centralized state management for customer data and analytics

### State Management
- React Context API for global state
- Reducer pattern for complex state updates
- Type-safe state interfaces with TypeScript

### Styling Architecture
- CSS custom properties for theming (light/dark modes)
- Glassmorphism effects using backdrop-filter
- Responsive design with CSS Grid and Flexbox
- Component-scoped styling with CSS modules approach

### Animation System
- Framer Motion for declarative animations
- Page transitions with AnimatePresence
- Micro-interactions for enhanced UX
- Performance-optimized animation triggers

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Setup Steps

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd FinTech_Project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build**:
   ```bash
   npm run preview
   ```

## 📖 Usage

### Development
- Run `npm run dev` to start the development server
- Open `http://localhost:5173` in your browser
- The app supports hot module replacement for instant updates

### Production
- Run `npm run build` to create an optimized production build
- The built files will be in the `dist/` directory
- Serve the `dist/` folder using any static server

### Features Overview
1. **Landing Page**: Experience the premium video background and animated hero section
2. **Customer Dashboard**: Simulate financial transactions and view AI recommendations
3. **Bank Dashboard**: Analyze aggregated customer data and risk metrics
4. **Theme Toggle**: Switch between light and dark modes using the toggle button

## 🎨 Design System

### Color Palette
- **Primary**: Dynamic based on theme (light: #ffffff, dark: #1a1a1a)
- **Accent**: Glassmorphism blue (#3b82f6)
- **Text**: Theme-aware text colors with proper contrast ratios

### Typography
- **Font Family**: System fonts for optimal performance
- **Hierarchy**: Consistent heading sizes and spacing

### Components
- **Glass Cards**: Backdrop-filter based containers
- **Animated Buttons**: Hover effects with Framer Motion
- **Charts**: SVG-based data visualization
- **Forms**: Styled input components with validation

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory for custom configurations:
```env
VITE_APP_TITLE=AI Financial Behavior Intelligence Simulator
VITE_API_BASE_URL=https://api.example.com
```

### Build Configuration
Modify `vite.config.ts` for custom build settings:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Add custom configuration here
})
```

## 🧪 Testing

### Running Tests
```bash
npm run test
```

### Test Coverage
```bash
npm run test:coverage
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use semantic commit messages
- Ensure all tests pass before submitting PR
- Maintain consistent code style

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by modern fintech applications and Awwwards design trends
- Built with React, TypeScript, and modern web technologies
- Special thanks to the open-source community for the amazing tools

## 📞 Support

For questions or support, please open an issue on the GitHub repository or contact the development team.

---

**Built with ❤️ for the future of financial intelligence**