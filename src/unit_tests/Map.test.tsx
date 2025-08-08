import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ThemeProvider, createTheme } from '@mui/material';
import Map from '../components/Map';

// Mock mapboxgl
jest.mock('mapbox-gl', () => {
  const addControlMock = jest.fn();
  const onMock = jest.fn();
  const offMock = jest.fn();
  const setStyleMock = jest.fn();
  const setConfigPropertyMock = jest.fn();
  const isStyleLoadedMock = jest.fn().mockReturnValue(true);
  const loadedMock = jest.fn().mockReturnValue(true);
  const onceMock = jest.fn();

  // Create a mock Map constructor
  const MockMap = jest.fn().mockImplementation(() => {
    return {
      addControl: addControlMock,
      on: onMock,
      off: offMock,
      once: onceMock,
      setStyle: setStyleMock,
      setConfigProperty: setConfigPropertyMock,
      isStyleLoaded: isStyleLoadedMock,
      loaded: loadedMock,
    };
  });

  return {
    accessToken: 'mock-token',
    Map: MockMap,
    NavigationControl: jest.fn(),
  };
});

// Mock MapboxDraw
jest.mock('@mapbox/mapbox-gl-draw', () => {
  const changeModeMock = jest.fn();
  const deleteMock = jest.fn();
  const deleteAllMock = jest.fn();
  const getAllMock = jest.fn().mockReturnValue({ features: [] });

  return jest.fn(() => ({
    changeMode: changeModeMock,
    delete: deleteMock,
    deleteAll: deleteAllMock,
    getAll: getAllMock,
  }));
});

// Mock MapLegend component
jest.mock('../components/MapLegend', () => {
  return function MockMapLegend(props: {
    showHeatMap: boolean;
    showPlantingZones: boolean;
    showTreeEquity: boolean;
  }) {
    return (
      <div data-testid="mock-map-legend">
        <div data-testid="heat-map-prop">{props.showHeatMap.toString()}</div>
        <div data-testid="planting-zones-prop">{props.showPlantingZones.toString()}</div>
        <div data-testid="tree-equity-prop">{props.showTreeEquity.toString()}</div>
      </div>
    );
  };
});

// Create a theme for testing
const theme = createTheme();

// Wrap component with ThemeProvider for testing
const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  );
};

describe('Map Component', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders fallback UI when map fails to load', () => {
    // Mock console.error to prevent error messages in test output
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    // Mock mapboxgl.Map to throw an error
    const mapboxgl = jest.requireMock('mapbox-gl');
    mapboxgl.Map.mockImplementationOnce(() => {
      throw new Error('Map failed to load');
    });
    
    renderWithTheme(
      <Map
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Check that the fallback UI is rendered
    expect(screen.getByText('Map Failed to Load')).toBeInTheDocument();
    
    // Restore console.error
    jest.restoreAllMocks();
  });
});
