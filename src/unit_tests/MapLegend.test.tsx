import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material';
import MapLegend from '../components/MapLegend';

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

describe('MapLegend Component', () => {
  test('renders nothing when no layers are active', () => {
    renderWithTheme(
      <MapLegend
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Check that no legend elements are rendered
    expect(screen.queryByText('Heat Exposure')).not.toBeInTheDocument();
    expect(screen.queryByText('No Planting Zone')).not.toBeInTheDocument();
    expect(screen.queryByText('Tree Equity Score')).not.toBeInTheDocument();
  });

  test('renders heat map legend when showHeatMap is true', () => {
    renderWithTheme(
      <MapLegend
        showHeatMap={true}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Check that the heat map legend is rendered
    expect(screen.getByText('Heat Exposure')).toBeInTheDocument();
    expect(screen.getByText('High')).toBeInTheDocument();
    expect(screen.getByText('Low')).toBeInTheDocument();
    
    // Check that other legends are not rendered
    expect(screen.queryByText('No Planting Zone')).not.toBeInTheDocument();
    expect(screen.queryByText('Tree Equity Score')).not.toBeInTheDocument();
  });

  test('renders planting zones legend when showPlantingZones is true', () => {
    renderWithTheme(
      <MapLegend
        showHeatMap={false}
        showPlantingZones={true}
        showTreeEquity={false}
      />
    );
    
    // Check that the planting zones legend is rendered
    expect(screen.getByText('No Planting Zone')).toBeInTheDocument();
    expect(screen.getByText('Watermains')).toBeInTheDocument();
    expect(screen.getByText('Utility Lines')).toBeInTheDocument();
    expect(screen.getByText('Sewers')).toBeInTheDocument();
    
    // Check that other legends are not rendered
    expect(screen.queryByText('Heat Exposure')).not.toBeInTheDocument();
    expect(screen.queryByText('Tree Equity Score')).not.toBeInTheDocument();
  });

  test('renders tree equity legend when showTreeEquity is true', () => {
    renderWithTheme(
      <MapLegend
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={true}
      />
    );
    
    // Check that the tree equity legend is rendered
    expect(screen.getByText('Tree Equity Score')).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
    expect(screen.getByText('<70%')).toBeInTheDocument();
    
    // Check that other legends are not rendered
    expect(screen.queryByText('Heat Exposure')).not.toBeInTheDocument();
    expect(screen.queryByText('No Planting Zone')).not.toBeInTheDocument();
  });

  test('renders multiple legends when multiple layers are active', () => {
    renderWithTheme(
      <MapLegend
        showHeatMap={true}
        showPlantingZones={true}
        showTreeEquity={false}
      />
    );
    
    // Check that both heat map and planting zones legends are rendered
    expect(screen.getByText('Heat Exposure')).toBeInTheDocument();
    expect(screen.getByText('No Planting Zone')).toBeInTheDocument();
    
    // Check that tree equity legend is not rendered
    expect(screen.queryByText('Tree Equity Score')).not.toBeInTheDocument();
  });

  test('renders with proper styling', () => {
    renderWithTheme(
      <MapLegend
        showHeatMap={true}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Check that the legend container has the correct styling
    const legendContainer = screen.getByText('Heat Exposure').closest('div');
    expect(legendContainer).toBeInTheDocument();
    
    // Find the Paper component directly
    const paper = screen.getByText('Heat Exposure').closest('div.MuiPaper-root');
    expect(paper).toBeInTheDocument();
    expect(paper).toHaveStyle({ position: 'absolute' });
    expect(paper).toHaveStyle({ zIndex: 1000 });
    expect(paper).toHaveStyle({ backgroundColor: 'rgba(255, 255, 255, 0.9)' });
  });
});
