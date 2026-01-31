# NBA Stats - React + TypeScript SPA

A modern, responsive Single Page Application (SPA) for exploring NBA statistics, built with React, TypeScript, Vite, Mantine, and Recharts.

## Features

- **Home Dashboard**: Interactive carousel of top players and quick navigation.
- **Players**: Browse players with search and filtering. View detailed stats, biological info, and radar charts.
- **Teams**: Grid view of all NBA teams with detailed roster and franchise info.
- **Comparison Tool**: Compare up to 5 players side-by-side with overlaid radar charts and statistical breakdowns.
- **Dark Mode**: High-contrast dark theme by default, with a toggle for light mode.
- **Responsive Design**: Optimized for mobile, tablet, and desktop.

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **UI Library**: Mantine (Components, Hooks, Carousel)
- **Routing**: React Router v6
- **Data Fetching**: TanStack Query (React Query)
- **Charts**: Recharts
- **Icons**: Tabler Icons

## Getting Started

### 1. Installation

```bash
git clone <repository-url>
cd nba-stats
npm install
```

### 2. Run Locally

```bash
npm run dev
```

The app will start at `http://localhost:5173`.

### 3. Build for Production

```bash
npm run build
npm run preview
```

## API & Data Source (Important)

This project currently uses **Mock Data** by default to allow development without API limits or costs. The mock data includes rich player statistics and team information.

### Switching to Real API (RapidAPI)

The application is architected to easily switch to the **API-NBA** service on RapidAPI.

1.  **Get an API Key**:
    - Sign up at [RapidAPI](https://rapidapi.com/).
    - Subscribe to [API-NBA](https://rapidapi.com/api-sports/api/api-nba) (there is a free tier).

2.  **Configure Environment**:
    - Create a `.env` file in the root directory.
    - Add your key:
      ```env
      VITE_RAPIDAPI_KEY=your_api_key_here
      VITE_RAPIDAPI_HOST=api-nba-v1.p.rapidapi.com
      ```

3.  **Update `apiClient.ts`**:
    - Open `src/services/apiClient.ts`.
    - Change `const USE_MOCK = true;` to `false`.
    - Uncomment the fetch logic in `fetchPlayers`, `fetchPlayerById`, etc.
    - Map the API response fields to the `ExtendedPlayer` and `Team` interfaces defined in `src/types/nba.d.ts`.

    *Note: The RapidAPI response structure may differ slightly from the internal types. You will need to write a simple mapper function to transform the API JSON into the application's expected format.*

## Project Structure

```
src/
  ├── components/    # Reusable UI components (PlayerCard, StatRadar, etc.)
  ├── hooks/         # React Query hooks (usePlayers, useTeams)
  ├── mocks/         # Static data for development
  ├── pages/         # Page components (Home, Players, Teams, Compare)
  ├── services/      # API client and fetcher functions
  ├── types/         # TypeScript interfaces
  ├── App.tsx        # Main application layout and providers
  ├── main.tsx       # Entry point
  └── theme.ts       # Mantine theme configuration
```

## Legal Disclaimer

All NBA logos and player images are trademarks of the National Basketball Association. This project is for educational and portfolio purposes only. Ensure you have the rights or use placeholder images for commercial applications.
