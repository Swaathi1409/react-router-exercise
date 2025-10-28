# react-router-exercise
# Swaathi's Portfolio

A fully responsive personal portfolio website built with React, showcasing education, skills, projects, experience, and achievements with interactive features.

## 🎯 Project Overview

A multi-page React portfolio application featuring:
- Professional profile and information display
- Interactive thermostat simulator
- Countdown timer application
- Modular and reusable component architecture

## 🚀 Features

- **Multi-page Navigation**: 8 distinct pages with React Router
- **Responsive Design**: Works seamlessly across devices
- **Interactive Components**: 
  - Thermostat with Celsius/Fahrenheit conversion
  - Countdown timer with custom time setting
- **Reusable Components**: Modular design for maintainability
- **Clean UI**: Consistent styling and user experience

## 📁 Project Structure

```
src/
├── components/
│   ├── Button.jsx
│   ├── ControlButtons.jsx
│   ├── Footer.jsx
│   ├── Heading.jsx
│   ├── Image.jsx
│   ├── InputField.jsx
│   ├── Navbar.jsx
│   ├── Paragraph.jsx
│   ├── ProfileSummary.jsx
│   ├── SubHeading.jsx
│   ├── TimerDisplay.jsx
│   └── TimeSetter.jsx
├── pages/
│   ├── Home.jsx
│   ├── Education.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Achievements.jsx
│   ├── Thermostat.jsx
│   └── Timer.jsx
├── App.jsx
├── App.css
└── Skills.css
```

## 🛠️ Technologies Used

- **React** - UI component library
- **React Router DOM** - Client-side routing
- **JavaScript (ES6+)** - Core logic
- **CSS3** - Styling
- **HTML5** - Markup

## 📦 Installation

1. **Clone the repository**
```bash
git clone https://github.com/Swaathi1409/portfolio.git
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Install required packages**
```bash
npm install react-router-dom
```

4. **Start the development server**
```bash
npm start
```

5. **Open in browser**
```
http://localhost:3000
```

## 🎨 Component Architecture

### Reusable Components
- **Button** - Styled button with onClick handler
- **Heading** - H1 text component
- **SubHeading** - H2 text component
- **Paragraph** - Paragraph text component
- **Image** - Image display with alt text
- **InputField** - Number input with validation
- **ProfileSummary** - Profile card with image and bio
- **TimeSetter** - Time input interface
- **TimerDisplay** - Formatted time display
- **ControlButtons** - Start/Pause/Reset controls

### Page Components
- **Home** - Profile summary and introduction
- **Education** - Academic background
- **Skills** - Technical skills grid
- **Projects** - Portfolio projects with GitHub links
- **Experience** - Work experience details
- **Achievements** - Awards and recognitions
- **Thermostat** - Interactive temperature control
- **Timer** - Countdown timer application

## 🔧 Key Functionalities

### Thermostat
- Increment/decrement temperature
- Toggle between Celsius and Fahrenheit
- Real-time temperature conversion

### Timer
- Set custom minutes and seconds
- Start/pause/reset controls
- Live countdown display
- Input validation (0-999 minutes, 0-59 seconds)

## 📊 System Architecture

**Data Flow:**
```
User Interaction → Router → Page Components → Reusable Components → 
Props Pass Data → State Updates (useState/useEffect) → UI Re-render
```

## 🌐 Pages Overview

| Page | Description |
|------|-------------|
| Home | Profile summary with picture and bio |
| Education | Academic qualifications and institutions |
| Skills | Technical skills displayed in card layout |
| Projects | Portfolio projects with descriptions and links |
| Experience | Professional work experience |
| Achievements | Awards and recognitions |
| Thermostat | Interactive temperature control simulator |
| Timer | Countdown timer with custom time setting |

## 🎯 Result

A fully functional multi-page portfolio website with navigation between 8 pages built using modular React components and client-side routing.

## 👤 Author

**Swaathi B**
- GitHub: [@Swaathi1409](https://github.com/Swaathi1409)
- Portfolio: [Self Portfolio](https://github.com/Swaathi1409/swaathi-portfolio)

## 📝 License

© 2025 Swaathi's Portfolio. All rights reserved.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For any queries or suggestions, feel free to reach out through GitHub.

---

**Built with ❤️ using React**