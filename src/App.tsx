import React, { useState } from 'react';
import { CssBaseline, ThemeProvider, createTheme, Box, Button } from '@mui/material';
import Map from './components/Map';
import ControlPanel from './components/ControlPanel';
import EnvironmentalOutcomes from './components/EnvironmentalOutcomes';
import Navbar from './components/Navbar';
import LightTimeControl from './components/LightTimeControl';
import { TreeData, LightPreset, SelectedArea } from './types';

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

  // State for map layers - all default to false so none are active initially
  const [showHeatMap, setShowHeatMap] = useState(false);
  const [showPlantingZones, setShowPlantingZones] = useState(false);
  const [showTreeEquity, setShowTreeEquity] = useState(false);
  
  // State for light preset
  const [lightPreset, setLightPreset] = useState<LightPreset>('day');
  
  // State for drawing mode
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  
  // State for selected area
  const [selectedArea, setSelectedArea] = useState<SelectedArea | null>(null);
  
  // State for environmental outcomes visibility
  const [showOutcomes, setShowOutcomes] = useState(false);
  
  // State for control panel expansion
  const [controlPanelExpanded, setControlPanelExpanded] = useState(true);
  
  // State for environmental outcomes panel expansion
  const [outcomesExpanded, setOutcomesExpanded] = useState(false);

  // mock data
  const environmentalOutcomes = [
    {
      id: 'co2',
      name: 'CO₂ Reduction',
      value: 0,
      unit: 'kg/year',
      icon: 'co2'
    },
    {
      id: 'temperature',
      name: 'Temperature Reduction',
      value: parseFloat((treeData.count * 0.005).toFixed(2)), // degrees Celsius
      unit: '°C',
      icon: 'temperature'
    },
    {
      id: 'energy',
      name: 'Energy Savings',
      value: Math.round(treeData.count * 12.5), // kWh per year
      unit: 'kWh/year',
      icon: 'energy'
    },
    {
      id: 'water',
      name: 'Stormwater Managed',
      value: Math.round(treeData.count * 2.3 * 10) / 10, // cubic meters per year
      unit: 'm³/year',
      icon: 'air'
    }
  ];

  // Handle tree data changes
  const handleTreeDataChange = (newData: TreeData) => {
    setTreeData(newData);
  };

  // Toggle heat map - turn off other toggles when this is turned on
  const handleHeatMapToggle = () => {
    const newState = !showHeatMap;
    setShowHeatMap(newState);
    
    // If turning on, turn off other toggles
    if (newState) {
      setShowPlantingZones(false);
      setShowTreeEquity(false);
    }
  };

  // Toggle planting zones - turn off other toggles when this is turned on
  const handlePlantingZonesToggle = () => {
    const newState = !showPlantingZones;
    setShowPlantingZones(newState);
    
    // If turning on, turn off other toggles
    if (newState) {
      setShowHeatMap(false);
      setShowTreeEquity(false);
    }
  };

  // Toggle tree equity - turn off other toggles when this is turned on
  const handleTreeEquityToggle = () => {
    const newState = !showTreeEquity;
    setShowTreeEquity(newState);
    
    // If turning on, turn off other toggles
    if (newState) {
      setShowHeatMap(false);
      setShowPlantingZones(false);
    }
  };
  
  // Toggle drawing mode
  const handleDrawingModeToggle = () => {
    setIsDrawingMode(!isDrawingMode);
  };
  
  // Handle area selection
  const handleAreaSelected = (area: SelectedArea) => {
    setSelectedArea(area);
    setIsDrawingMode(false);
    // Don't automatically show outcomes, wait for user to click "View Results" button
    setOutcomesExpanded(true); // Expand the environmental outcomes panel when it does show
  };
  
  // Handle view results button click
  const handleViewResults = () => {
    setShowOutcomes(true);
    // Hide control panel completely instead of just collapsing it
  };
  
  // Handle create new scenario button click
  const handleCreateNewScenario = () => {
    setShowOutcomes(false);
    setSelectedArea(null);
    // Reset tree data to default values
    setTreeData({
      count: 100,
      budget: 50000,
      timeline: 12,
    });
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
          showTreeEquity={showTreeEquity}
          lightPreset={lightPreset}
          isDrawingMode={isDrawingMode}
          onAreaSelected={handleAreaSelected}
        />

        {/* Navbar - At the top of the page */}
        <Navbar />

        {/* Control Panel - Only shown when outcomes are not visible */}
        {!showOutcomes && (
          <ControlPanel
            treeData={treeData}
            onTreeDataChange={handleTreeDataChange}
            showHeatMap={showHeatMap}
            onHeatMapToggle={handleHeatMapToggle}
            showPlantingZones={showPlantingZones}
            onPlantingZonesToggle={handlePlantingZonesToggle}
            showTreeEquity={showTreeEquity}
            onTreeEquityToggle={handleTreeEquityToggle}
            isDrawingMode={isDrawingMode}
            onDrawingModeToggle={handleDrawingModeToggle}
            expanded={controlPanelExpanded}
            setExpanded={setControlPanelExpanded}
            selectedArea={selectedArea}
            onViewResults={handleViewResults}
          />
        )}
        
        {/* Create New Scenario Button - Only shown when outcomes are visible */}
        {showOutcomes && (
          <Box
            sx={{
              position: 'absolute',
              top: 74, // Below navbar
              right: 20,
              zIndex: 1000
            }}
          >
            <Button
              variant="outlined"
              onClick={handleCreateNewScenario}
              sx={{ 
                fontWeight: 'bold',
                bgcolor: 'white',
                color: 'primary.main',
                borderRadius: '20px',
                px: 3,
                textTransform: 'none',
                borderColor: '#e0e0e0',
                boxShadow: '0px 3px 8px rgba(0,0,0,0.15)',
                '&:hover': {
                  bgcolor: '#f5f5f5',
                  boxShadow: '0px 4px 10px rgba(0,0,0,0.2)',
                  borderColor: '#e0e0e0'
                }
              }}
            >
              Create new scenario
            </Button>
          </Box>
        )}

        {/* Light Time Control - Overlaid at the bottom left */}
        <LightTimeControl 
          lightPreset={lightPreset}
          onLightPresetChange={setLightPreset}
          showHeatMap={showHeatMap}
          showPlantingZones={showPlantingZones}
          showTreeEquity={showTreeEquity}
        />

        {/* Environmental Outcomes - Overlaid at the bottom */}
        <EnvironmentalOutcomes 
          outcomes={environmentalOutcomes} 
          selectedArea={selectedArea}
          visible={showOutcomes}
          expanded={outcomesExpanded}
          setExpanded={setOutcomesExpanded}
          treeCount={treeData.count}
        />
      </Box>
    </ThemeProvider>
  );
};

export default App;
