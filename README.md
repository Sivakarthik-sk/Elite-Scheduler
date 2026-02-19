# Elite Schedule

An advanced, AI-powered productivity application designed to optimize your daily workflow. Built with React, Vite, and Electron, Elite Schedule combines robust task management with gamification and intelligent scheduling to help you achieve peak performance.

## 🌟 Key Features

### 🧠 Smart Scheduling
*   **AI Optimization**: Automatically rebalance your weekly schedule based on task priority and energy levels (`utils/aiScheduler`).
*   **Dynamic Time Slots**: Customizable daily time ranges to fit your workday.

### 🎮 Gamification
*   **XP & Leveling System**: Earn experience points for completing tasks.
*   **Visual Rewards**: Confetti celebrations upon leveling up.
*   **Level Badges**: Track your progress from Novice to Elite.

### 🎯 Focus & Productivity
*   **Focus Mode**: specific interface for deep work with distraction-free layout.
*   **Task Energy Ratings**: Categorize tasks by High, Medium, or Low energy requirement.

### 📊 Task Management
*   **Interactive Dashboard**: Drag-and-drop interface powered by `@dnd-kit`.
*   **CRUD Operations**: Easily Add, Edit, Move, and Resize tasks.
*   **Categorization**: Organize tasks by type (Work, Personal, Health, Learning).

### 🤖 Intelligent Assistant
*   **Elite Bot**: Integrated AI helper to guide your scheduling decisions.

### 📈 Analytics
*   **Statistics Dashboard**: Visualize your productivity trends with `recharts`.
*   **Completion Tracking**: Monitor daily and weekly performance.

### 💻 Cross-Platform
*   **Desktop App**: Native experience via Electron.
*   **Web App**: Progressive Web App (PWA) capabilities for browser access.

### 🎨 Personalization
*   **Themes & Modes**: Standard and other visual modes.
*   **Settings**: Configure start of week and daily hours.

## 🚀 Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
3.  **Run Desktop App**:
    ```bash
    npm run electron:dev
    ```

## 🛠 Tech Stack
*   **Frontend**: React, Vite
*   **State Management**: Context API
*   **Styling**: CSS Modules, Framer Motion
*   **Desktop**: Electron
*   **Charts**: Recharts
*   **Drag & Drop**: @dnd-kit
