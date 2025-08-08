# Smart Urban Ecosystem Planner

A React application for urban planners to visualize and plan tree planting in urban environments. This tool helps users understand the environmental impact of urban forestry decisions.

## Features

- **Interactive Map**: Visualize urban areas with heat map and planting zones (requires valid Mapbox token)
- **Control Panel**: Input parameters like number of trees, budget, and timeline
- **Environmental Outcomes**: View calculated environmental impacts including CO₂ reduction, temperature impact, air quality improvement, and energy savings

## Technologies Used

- React with TypeScript
- Material UI for components and styling
- Mapbox GL JS for interactive mapping
- React Hooks for state management

## Getting Started

### Prerequisites

- Node.js and npm installed
- A Mapbox access token (for full map functionality)

### Installation

1. Install dependencies
```
npm install
```

2. Add your Mapbox token
```
Add token to an env as REACT_APP_MAPBOX_ACCESS_TOKEN
```

3. Start the development server
```
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser

## Usage

1. Use the control panel to input the number of trees, budget, and timeline for your urban forestry project
2. Toggle map layers to view heat map and planting zones
3. Input number of trees
4. View the calculated environmental outcomes based on your inputs
5. Adjust inputs to see how different scenarios affect environmental outcomes
