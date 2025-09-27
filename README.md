# Real-Time Crypto Dashboard
A professional real-time cryptocurrency dashboard built with React, featuring live prices, market data, and 24h changes for top cryptocurrencies.

## Core Purpose
Provide a centralized, real-time view of cryptocurrency markets so users can quickly monitor live prices, daily percentage changes, and key market metrics without needing an exchange account. It serves both casual investors and developers as a lightweight, responsive crypto tracker.

## Features
- Real-time cryptocurrency price tracking

- Market data visualization with charts

- 24-hour price change indicators

- Offline data persistence (shows last cached data when offline)

- Responsive design for all devices

- Auto-refresh functionality (updates every 60 seconds)

## Technologies Used
- Frontend: React 18 with TypeScript

- Build Tool: Vite

- Styling: Tailwind CSS

- UI Components: shadcn-ui (Radix UI + Tailwind)

- Data Fetching: TanStack Query (@tanstack/react-query)


## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Or use [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) to install Node.js

### Installation

1. Clone the repository:
```sh
git clone https://github.com/oliviaroberta/CryptoDashboard.git
cd CryptoDashboard
```

2. Install dependencies:
```sh
npm install
```

3. Start the development server:
```sh
npm run dev
```

4. Open your browser and navigate to `http://localhost:8081`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # shadcn-ui components
│   ├── CryptoCard.tsx   # Individual crypto card component
│   └── CryptoDashboard.tsx # Main dashboard component
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── main.tsx            # Application entry point
```

## Features

### Offline Support
The dashboard automatically caches cryptocurrency data locally, so users can view the last successful data even when offline.

### Auto-refresh
Data refreshes every 60 seconds automatically to keep information current.

### Responsive Design
Fully responsive layout that works seamlessly across desktop, tablet, and mobile devices.

## License


MIT License - feel free to use this project for your own purposes.
