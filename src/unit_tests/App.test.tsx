import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

// Mock the Map component since it uses mapboxgl which is not available in the test environment
jest.mock('../components/Map', () => {
  return function MockMap(props: {
    showHeatMap: boolean;
    showPlantingZones: boolean;
    showTreeEquity: boolean;
    lightPreset?: string;
    isDrawingMode?: boolean;
    onAreaSelected?: (area: { coordinates: [number, number][]; area: number }) => void;
  }) {
    return (
      <div data-testid="mock-map">
        <div>Map Component</div>
        <div>showHeatMap: {props.showHeatMap ? 'true' : 'false'}</div>
        <div>showPlantingZones: {props.showPlantingZones ? 'true' : 'false'}</div>
        <div>showTreeEquity: {props.showTreeEquity ? 'true' : 'false'}</div>
        <div>lightPreset: {props.lightPreset}</div>
        <div>isDrawingMode: {props.isDrawingMode ? 'true' : 'false'}</div>
        <button 
          data-testid="select-area-button" 
          onClick={() => {
            if (props.onAreaSelected) {
              props.onAreaSelected({
                coordinates: [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]],
                area: 1000
              });
            }
          }}
        >
          Select Area
        </button>
      </div>
    );
  };
});

// Mock other components
jest.mock('../components/ControlPanel', () => {
  return function MockControlPanel(props: {
    onHeatMapToggle: () => void;
    onPlantingZonesToggle: () => void;
    onTreeEquityToggle: () => void;
    onDrawingModeToggle: () => void;
    onViewResults: () => void;
  }) {
    return (
      <div data-testid="mock-control-panel">
        <div>Control Panel</div>
        <button 
          data-testid="heat-map-toggle" 
          onClick={props.onHeatMapToggle}
        >
          Toggle Heat Map
        </button>
        <button 
          data-testid="planting-zones-toggle" 
          onClick={props.onPlantingZonesToggle}
        >
          Toggle Planting Zones
        </button>
        <button 
          data-testid="tree-equity-toggle" 
          onClick={props.onTreeEquityToggle}
        >
          Toggle Tree Equity
        </button>
        <button 
          data-testid="drawing-mode-toggle" 
          onClick={props.onDrawingModeToggle}
        >
          Toggle Drawing Mode
        </button>
        <button 
          data-testid="view-results-button" 
          onClick={props.onViewResults}
        >
          View Results
        </button>
      </div>
    );
  };
});

jest.mock('../components/EnvironmentalOutcomes', () => {
  return function MockEnvironmentalOutcomes(props: {
    visible: boolean;
  }) {
    return (
      <div data-testid="mock-environmental-outcomes" style={{ display: props.visible ? 'block' : 'none' }}>
        <div>Environmental Outcomes</div>
      </div>
    );
  };
});

jest.mock('../components/Navbar', () => {
  return function MockNavbar() {
    return <div data-testid="mock-navbar">Navbar</div>;
  };
});

jest.mock('../components/LightTimeControl', () => {
  return function MockLightTimeControl(props: {
    onLightPresetChange: (preset: string) => void;
  }) {
    return (
      <div data-testid="mock-light-time-control">
        <div>Light Time Control</div>
        <button 
          data-testid="light-preset-dawn" 
          onClick={() => props.onLightPresetChange('dawn')}
        >
          Dawn
        </button>
        <button 
          data-testid="light-preset-day" 
          onClick={() => props.onLightPresetChange('day')}
        >
          Day
        </button>
        <button 
          data-testid="light-preset-dusk" 
          onClick={() => props.onLightPresetChange('dusk')}
        >
          Dusk
        </button>
        <button 
          data-testid="light-preset-night" 
          onClick={() => props.onLightPresetChange('night')}
        >
          Night
        </button>
      </div>
    );
  };
});

describe('App Component', () => {
  test('renders all main components', () => {
    render(<App />);
    
    // Check that all main components are rendered
    expect(screen.getByTestId('mock-map')).toBeInTheDocument();
    expect(screen.getByTestId('mock-navbar')).toBeInTheDocument();
    expect(screen.getByTestId('mock-control-panel')).toBeInTheDocument();
    expect(screen.getByTestId('mock-light-time-control')).toBeInTheDocument();
    
    // Environmental outcomes should not be visible initially
    const environmentalOutcomes = screen.getByTestId('mock-environmental-outcomes');
    expect(environmentalOutcomes).toHaveStyle('display: none');
  });

  test('toggles heat map layer', () => {
    render(<App />);
    
    // Initially, heat map should be off
    expect(screen.getByText('showHeatMap: false')).toBeInTheDocument();
    
    // Toggle heat map on
    fireEvent.click(screen.getByTestId('heat-map-toggle'));
    
    // Heat map should now be on
    expect(screen.getByText('showHeatMap: true')).toBeInTheDocument();
    
    // Other layers should be off
    expect(screen.getByText('showPlantingZones: false')).toBeInTheDocument();
    expect(screen.getByText('showTreeEquity: false')).toBeInTheDocument();
  });

  test('toggles planting zones layer', () => {
    render(<App />);
    
    // Initially, planting zones should be off
    expect(screen.getByText('showPlantingZones: false')).toBeInTheDocument();
    
    // Toggle planting zones on
    fireEvent.click(screen.getByTestId('planting-zones-toggle'));
    
    // Planting zones should now be on
    expect(screen.getByText('showPlantingZones: true')).toBeInTheDocument();
    
    // Other layers should be off
    expect(screen.getByText('showHeatMap: false')).toBeInTheDocument();
    expect(screen.getByText('showTreeEquity: false')).toBeInTheDocument();
  });

  test('toggles tree equity layer', () => {
    render(<App />);
    
    // Initially, tree equity should be off
    expect(screen.getByText('showTreeEquity: false')).toBeInTheDocument();
    
    // Toggle tree equity on
    fireEvent.click(screen.getByTestId('tree-equity-toggle'));
    
    // Tree equity should now be on
    expect(screen.getByText('showTreeEquity: true')).toBeInTheDocument();
    
    // Other layers should be off
    expect(screen.getByText('showHeatMap: false')).toBeInTheDocument();
    expect(screen.getByText('showPlantingZones: false')).toBeInTheDocument();
  });

  test('toggles drawing mode', () => {
    render(<App />);
    
    // Initially, drawing mode should be off
    expect(screen.getByText('isDrawingMode: false')).toBeInTheDocument();
    
    // Toggle drawing mode on
    fireEvent.click(screen.getByTestId('drawing-mode-toggle'));
    
    // Drawing mode should now be on
    expect(screen.getByText('isDrawingMode: true')).toBeInTheDocument();
  });

  test('changes light preset', () => {
    render(<App />);
    
    // Initially, light preset should be day
    expect(screen.getByText('lightPreset: day')).toBeInTheDocument();
    
    // Change light preset to night
    fireEvent.click(screen.getByTestId('light-preset-night'));
    
    // Light preset should now be night
    expect(screen.getByText('lightPreset: night')).toBeInTheDocument();
  });

  test('shows environmental outcomes when area is selected and view results is clicked', () => {
    render(<App />);
    
    // Select an area
    fireEvent.click(screen.getByTestId('select-area-button'));
    
    // View results
    fireEvent.click(screen.getByTestId('view-results-button'));
    
    // Environmental outcomes should now be visible
    const environmentalOutcomes = screen.getByTestId('mock-environmental-outcomes');
    expect(environmentalOutcomes).toHaveStyle('display: block');
    
    // Control panel should not be visible
    expect(screen.queryByTestId('mock-control-panel')).not.toBeInTheDocument();
    
    // Create new scenario button should be visible
    const newScenarioButton = screen.getByText('Create new scenario');
    expect(newScenarioButton).toBeInTheDocument();
    
    // Click create new scenario button
    fireEvent.click(newScenarioButton);
    
    // Environmental outcomes should be hidden again
    expect(screen.getByTestId('mock-environmental-outcomes')).toHaveStyle('display: none');
    
    // Control panel should be visible again
    expect(screen.getByTestId('mock-control-panel')).toBeInTheDocument();
  });
});
