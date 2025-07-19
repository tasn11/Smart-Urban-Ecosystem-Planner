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

1. Clone the repository
```
git clone https://github.com/yourusername/smart-urban-ecosystem-planner.git
cd smart-urban-ecosystem-planner
```

2. Install dependencies
```
npm install
```

3. Add your Mapbox token
Open `src/components/Map.tsx` and replace the placeholder token:
```javascript
mapboxgl.accessToken = 'your-mapbox-token-here';
```

4. Start the development server
```
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser

## Usage

1. Use the control panel to input the number of trees, budget, and timeline for your urban forestry project
2. Toggle map layers to view heat map and planting zones
3. View the calculated environmental outcomes based on your inputs
4. Adjust inputs to see how different scenarios affect environmental outcomes

## Project Structure

- `src/components/` - React components
  - `Map.tsx` - Interactive map component using Mapbox GL JS
  - `ControlPanel.tsx` - User input controls
  - `EnvironmentalOutcomes.tsx` - Display of calculated environmental impacts
- `src/types/` - TypeScript type definitions
- `src/data/` - Mock data and calculations

## Future Enhancements

- Integration with real environmental data APIs
- User authentication and project saving
- More detailed environmental analysis
- Custom planting zone creation
- Species recommendation based on location and environmental factors

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Based on the Smart Urban Ecosystem Planner project proposal
- Uses mock data for demonstration purposes
