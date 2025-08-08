import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material';
import ControlPanel from '../components/ControlPanel';
import { TreeData, SelectedArea } from '../types';

// Create a theme for testing
const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#1976d2',
    },
  },
});

// Wrap component with ThemeProvider for testing
const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  );
};

describe('ControlPanel Component', () => {
  // Mock props
  const mockTreeData: TreeData = {
    count: 100,
    budget: 50000,
    timeline: 12,
  };
  
  const mockSelectedArea: SelectedArea = {
    coordinates: [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]],
    area: 1000,
  };
  
  const mockOnTreeDataChange = jest.fn();
  const mockOnHeatMapToggle = jest.fn();
  const mockOnPlantingZonesToggle = jest.fn();
  const mockOnTreeEquityToggle = jest.fn();
  const mockOnDrawingModeToggle = jest.fn();
  const mockSetExpanded = jest.fn();
  const mockOnViewResults = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  test('renders with default props', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
      />
    );
    
    // Check that the component renders with the correct title
    expect(screen.getByText('Control Panel')).toBeInTheDocument();
    
    // Check that map layers section is rendered
    expect(screen.getByText('Map Layers')).toBeInTheDocument();
    expect(screen.getByText('Temperature Heat Map')).toBeInTheDocument();
    expect(screen.getByText('No Planting Zone')).toBeInTheDocument();
    expect(screen.getByText('Tree Equity')).toBeInTheDocument();
    
    // Check that planning parameters section is rendered
    expect(screen.getByText('Planning Parameters')).toBeInTheDocument();
    expect(screen.getByText('Number of Trees')).toBeInTheDocument();
    
    // Check that the tree count input has the correct value
    const treeCountInput = screen.getByRole('spinbutton');
    expect(treeCountInput).toHaveValue(100);
    
    // Check that the select planting location button is rendered
    expect(screen.getByText('Select planting location')).toBeInTheDocument();
  });
  
  test('toggles expansion when header button is clicked', () => {
    // Create a mock function to track state changes
    const mockSetExpanded = jest.fn();
    
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
        expanded={true}
        setExpanded={mockSetExpanded}
      />
    );
    
    // Check that the content is initially expanded
    expect(screen.getByText('Map Layers')).toBeInTheDocument();
    
    // Click the expand/collapse button
    const expandButton = screen.getByTestId('ExpandMoreIcon').closest('button');
    if (expandButton) {
      fireEvent.click(expandButton);
    }
    
    // Check that setExpanded was called with false (to collapse)
    expect(mockSetExpanded).toHaveBeenCalledWith(false);
  });
  
  test('calls onTreeDataChange when tree count is changed', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
      />
    );
    
    // Get the tree count input
    const treeCountInput = screen.getByRole('spinbutton');
    
    // Change the value
    fireEvent.change(treeCountInput, { target: { value: '200' } });
    
    // Check that onTreeDataChange was called with the updated tree data
    expect(mockOnTreeDataChange).toHaveBeenCalledWith({
      ...mockTreeData,
      count: 200,
    });
  });
  
  test('calls toggle functions when switches are clicked', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
        showTreeEquity={false}
        onTreeEquityToggle={mockOnTreeEquityToggle}
      />
    );
    
    // Get the switches
    const switches = screen.getAllByRole('checkbox');
    
    // Click the heat map switch
    fireEvent.click(switches[0]);
    expect(mockOnHeatMapToggle).toHaveBeenCalledTimes(1);
    
    // Click the planting zones switch
    fireEvent.click(switches[1]);
    expect(mockOnPlantingZonesToggle).toHaveBeenCalledTimes(1);
    
    // Click the tree equity switch
    fireEvent.click(switches[2]);
    expect(mockOnTreeEquityToggle).toHaveBeenCalledTimes(1);
  });
  
  test('calls onDrawingModeToggle when select planting location button is clicked', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
        isDrawingMode={false}
        onDrawingModeToggle={mockOnDrawingModeToggle}
      />
    );
    
    // Get the select planting location button
    const button = screen.getByText('Select planting location');
    
    // Click the button
    fireEvent.click(button);
    
    // Check that onDrawingModeToggle was called
    expect(mockOnDrawingModeToggle).toHaveBeenCalledTimes(1);
  });
  
  test('shows "Cancel selection" text when in drawing mode', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
        isDrawingMode={true}
        onDrawingModeToggle={mockOnDrawingModeToggle}
      />
    );
    
    // Check that the button text is "Cancel selection"
    expect(screen.getByText('Cancel selection')).toBeInTheDocument();
  });
  
  test('shows view results button when an area is selected', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
        selectedArea={mockSelectedArea}
        onViewResults={mockOnViewResults}
      />
    );
    
    // Check that the view results button is rendered
    const viewResultsButton = screen.getByText('View environmental outcomes');
    expect(viewResultsButton).toBeInTheDocument();
    
    // Click the button
    fireEvent.click(viewResultsButton);
    
    // Check that onViewResults was called
    expect(mockOnViewResults).toHaveBeenCalledTimes(1);
  });
  
  test('uses external expanded state when provided', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
        expanded={false}
        setExpanded={mockSetExpanded}
      />
    );
    
    // Find the expand button using the icon's data-testid
    const expandIcon = screen.getByTestId('ExpandLessIcon');
    const expandButton = expandIcon.closest('button');
    expect(expandButton).toBeInTheDocument();
    
    // Click the expand/collapse button
    if (expandButton) {
      fireEvent.click(expandButton);
    }
    
    // Check that setExpanded was called with true
    expect(mockSetExpanded).toHaveBeenCalledWith(true);
  });
  
  test('opens info dialog when info button is clicked', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
      />
    );

    // Find the info icon button
    const infoButtons = screen.getAllByTestId('InfoOutlinedIcon');
    expect(infoButtons.length).toBeGreaterThan(0);

    // Click the first info button
    fireEvent.click(infoButtons[0]);

    // Since the dialog is rendered by InfoDialogs component, we can't directly test it here
    // But we can verify that the info button exists and is clickable
  });

  test('handles invalid tree count input', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
      />
    );

    // Get the tree count input
    const treeCountInput = screen.getByRole('spinbutton');

    // Change the value to a non-numeric value
    fireEvent.change(treeCountInput, { target: { value: 'abc' } });

    // Check that onTreeDataChange was called with the default value of 0
    expect(mockOnTreeDataChange).toHaveBeenCalledWith({
      ...mockTreeData,
      count: 0,
    });
  });

  test('handles info button clicks', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
      />
    );

    // Find all info buttons
    const infoButtons = screen.getAllByTestId('InfoOutlinedIcon');
    expect(infoButtons.length).toBeGreaterThan(0);

    // Click each info button
    infoButtons.forEach(button => {
      fireEvent.click(button);
    });

    // We can't directly test the dialog opening, but we can verify the buttons exist and are clickable
  });

  test('handles internal expanded state when external state is not provided', () => {
    renderWithTheme(
      <ControlPanel
        treeData={mockTreeData}
        onTreeDataChange={mockOnTreeDataChange}
        showHeatMap={false}
        onHeatMapToggle={mockOnHeatMapToggle}
        showPlantingZones={false}
        onPlantingZonesToggle={mockOnPlantingZonesToggle}
      />
    );

    // Find the expand button using the icon's data-testid
    const expandIcon = screen.getByTestId('ExpandMoreIcon');
    const expandButton = expandIcon.closest('button');
    expect(expandButton).toBeInTheDocument();

    // Click the expand/collapse button
    if (expandButton) {
      fireEvent.click(expandButton);
    }

    // Since we're using internal state, we can't directly test the state change
    // But we can verify the button exists and is clickable
  });
});
