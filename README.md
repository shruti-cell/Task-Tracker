# Task Tracker Application

A modern, full-featured Task Tracker application built with Angular.

## Features

- ✅ Add new tasks
- 📋 View all tasks
- ✓ Mark tasks as completed
- 🎨 Modern, responsive UI
- 💾 Local storage persistence

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

## Build

To build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Technologies Used

- Angular 17
- TypeScript
- RxJS
- CSS3

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── task.model.ts
│   ├── services/
│   │   └── task.service.ts
│   ├── components/
│   │   ├── task-tracker/
│   │   └── task-item/
│   ├── app.component.ts
│   └── app.config.ts
├── index.html
├── styles.css
└── main.ts
```

