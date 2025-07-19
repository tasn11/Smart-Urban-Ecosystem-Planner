import React, { useState } from 'react';
import { CssBaseline, ThemeProvider, createTheme, Box } from '@mui/material';
import Map from './components/Map';
import ControlPanel from './components/ControlPanel';
import EnvironmentalOutcomes from './components/EnvironmentalOutcomes';
import Navbar from './components/Navbar';
import { TreeData } from './types';
import { calculateEnvironmentalOutcomes } from './data/mockData';

// Create a theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32', // Green color for environmental theme
    },
    secondary: {
      main: '#1976d2',
    },
  },
});

const App: React.FC = () => {
  // State for tree data
  const [treeData, setTreeData] = useState<TreeData>({
    count: 100,
    budget: 50000,
    timeline: 12,
  });

  // State for map layers
  const [showHeatMap, setShowHeatMap] = useState(true);
  const [showPlantingZones, setShowPlantingZones] = useState(true);

  // Calculate environmental outcomes based on tree count
  const environmentalOutcomes = calculateEnvironmentalOutcomes(treeData.count);

  // Handle tree data changes
  const handleTreeDataChange = (newData: TreeData) => {
    setTreeData(newData);
  };

  // Toggle heat map
  const handleHeatMapToggle = () => {
    setShowHeatMap(!showHeatMap);
  };

  // Toggle planting zones
  const handlePlantingZonesToggle = () => {
    setShowPlantingZones(!showPlantingZones);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          height: '100vh',
          width: '100vw',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '64px', // Add padding to account for the navbar height
        }}
      >
        {/* Map Component - Takes up the entire page */}
        <Map
          showHeatMap={showHeatMap}
          showPlantingZones={showPlantingZones}
        />

        {/* Navbar - At the top of the page */}
        <Navbar />

        {/* Control Panel - Moved to top right */}
        <ControlPanel
          treeData={treeData}
          onTreeDataChange={handleTreeDataChange}
          showHeatMap={showHeatMap}
          onHeatMapToggle={handleHeatMapToggle}
          showPlantingZones={showPlantingZones}
          onPlantingZonesToggle={handlePlantingZonesToggle}
        />

        {/* Environmental Outcomes - Overlaid at the bottom */}
        <EnvironmentalOutcomes outcomes={environmentalOutcomes} />
      </Box>
    </ThemeProvider>
  );
};

export default App;
