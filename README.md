# Micro Habit Tracker

A beautiful, responsive React-based habit tracking application with intelligent nudges and data-driven insights. Built with modern web technologies and designed for both desktop and mobile use.

## ✨ Features

### 🎯 Core Functionality
- **Habit Management**: Add, edit, and delete habits with custom icons and colors
- **Daily Tracking**: Toggle habit completion with smooth animations
- **Local Storage**: All data persists locally in your browser
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 📊 Statistics & Analytics
- **Real-time Charts**: Weekly and monthly progress visualization using Recharts
- **Streak Tracking**: Current and longest streak calculations
- **Completion Rates**: Percentage-based progress tracking
- **Individual & Overall Stats**: View statistics per habit or across all habits

### 🧠 Smart Nudges System
- **Pattern Recognition**: Analyzes your habit completion patterns
- **Personalized Suggestions**: Provides actionable advice based on your behavior
- **Priority-based Alerts**: High, medium, and low priority nudges
- **Streak Protection**: Warns when you're about to break a streak
- **Day-of-week Analysis**: Identifies problematic days and suggests solutions

### 🎨 User Experience
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **PWA Ready**: Installable as a progressive web app
- **Offline Support**: Works without internet connection
- **Mobile-First**: Optimized for touch interactions

## 🚀 Tech Stack

- **React 18** - Modern React with hooks and context
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Recharts** - Composable charting library
- **Lucide React** - Beautiful & consistent icon toolkit
- **LocalStorage** - Client-side data persistence

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd micro-habit-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📱 PWA Features

This app is designed as a Progressive Web App (PWA) with:
- **Installable**: Add to home screen on mobile devices
- **Offline Support**: Works without internet connection
- **App-like Experience**: Full-screen mode and native feel

## 🎯 Usage Guide

### Adding Habits
1. Click "Add Habit" button
2. Enter a descriptive title
3. Choose an icon and color theme
4. Save to start tracking

### Tracking Progress
- Click the toggle button on any habit card to mark it complete/incomplete
- View your current streak and completion status
- Check the statistics dashboard for detailed insights

### Understanding Nudges
- **High Priority**: Urgent actions needed (e.g., streak about to break)
- **Medium Priority**: Important suggestions (e.g., day-of-week patterns)
- **Low Priority**: General encouragement and tips

### Customization
- Toggle between light and dark themes
- Enable/disable nudges in settings
- Choose from 9 different icons and 10 color themes

## 🔧 Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # App header with stats
│   ├── HabitList.jsx   # Main habits grid
│   ├── HabitCard.jsx   # Individual habit display
│   ├── AddHabitForm.jsx # Add/edit habit modal
│   ├── StatsDashboard.jsx # Charts and analytics
│   ├── NudgesPanel.jsx # Smart suggestions
│   └── Footer.jsx      # App footer
├── context/
│   └── HabitsContext.js # React context for state management
├── hooks/
│   └── useLocalStorage.js # Custom hook for persistence
├── utils/
│   ├── stats.js        # Statistics calculations
│   └── nudges.js       # Nudge generation logic
├── styles/
│   └── globals.css     # Global styles and Tailwind
├── App.jsx             # Main app component
└── main.jsx            # App entry point
```

## 🧠 Nudge Algorithm

The smart nudges system analyzes:
- **Day-of-week patterns**: Identifies which days you struggle with
- **Streak analysis**: Tracks current and longest streaks
- **Recent performance**: Compares recent vs. historical completion rates
- **Timing patterns**: Suggests optimal completion times

## 🔮 Future Enhancements

- **Cloud Sync**: Firebase integration for cross-device sync
- **Reminders**: Push notifications and email reminders
- **Social Features**: Share progress with friends
- **Advanced Analytics**: More detailed insights and predictions
- **Habit Templates**: Pre-built habit suggestions
- **Export Data**: Download your habit data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ using React and modern web technologies
- Icons by [Lucide](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

**Start building better habits today!** 🎯
