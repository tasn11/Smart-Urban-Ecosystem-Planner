import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material';
import LightTimeControl from '../components/LightTimeControl';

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

describe('LightTimeControl Component', () => {
  const mockOnLightPresetChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders nothing when any map layer is active', () => {
    // Test with heat map active
    const { rerender } = renderWithTheme(
      <LightTimeControl
        lightPreset="day"
        onLightPresetChange={mockOnLightPresetChange}
        showHeatMap={true}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    expect(screen.queryByLabelText('light-time')).not.toBeInTheDocument();
    
    // Test with planting zones active
    rerender(
      <ThemeProvider theme={theme}>
        <LightTimeControl
          lightPreset="day"
          onLightPresetChange={mockOnLightPresetChange}
          showHeatMap={false}
          showPlantingZones={true}
          showTreeEquity={false}
        />
      </ThemeProvider>
    );
    
    expect(screen.queryByLabelText('light-time')).not.toBeInTheDocument();
    
    // Test with tree equity active
    rerender(
      <ThemeProvider theme={theme}>
        <LightTimeControl
          lightPreset="day"
          onLightPresetChange={mockOnLightPresetChange}
          showHeatMap={false}
          showPlantingZones={false}
          showTreeEquity={true}
        />
      </ThemeProvider>
    );
    
    expect(screen.queryByLabelText('light-time')).not.toBeInTheDocument();
  });

  test('renders collapsed view initially when no map layers are active', () => {
    renderWithTheme(
      <LightTimeControl
        lightPreset="day"
        onLightPresetChange={mockOnLightPresetChange}
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Check that the button is rendered
    const button = screen.getByLabelText('light-time');
    expect(button).toBeInTheDocument();
    
    // Check that the slider is not rendered
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
  });

  test('expands when the button is clicked', () => {
    renderWithTheme(
      <LightTimeControl
        lightPreset="day"
        onLightPresetChange={mockOnLightPresetChange}
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Click the button to expand
    const button = screen.getByLabelText('light-time');
    fireEvent.click(button);
    
    // Check that the slider is now rendered
    expect(screen.getByRole('slider')).toBeInTheDocument();
  });

  test('collapses when the close button is clicked', () => {
    renderWithTheme(
      <LightTimeControl
        lightPreset="day"
        onLightPresetChange={mockOnLightPresetChange}
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Click the button to expand
    const expandButton = screen.getByLabelText('light-time');
    fireEvent.click(expandButton);
    
    // Check that the slider is rendered
    expect(screen.getByRole('slider')).toBeInTheDocument();
    
    // Click the close button
    const closeButton = screen.getByTestId('CloseIcon').closest('button');
    if (closeButton) {
      fireEvent.click(closeButton);
    }
    
    // Check that the slider is no longer rendered
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
  });

  test('calls onLightPresetChange when slider value changes', () => {
    renderWithTheme(
      <LightTimeControl
        lightPreset="day"
        onLightPresetChange={mockOnLightPresetChange}
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Click the button to expand
    const button = screen.getByLabelText('light-time');
    fireEvent.click(button);
    
    // Get the slider
    const slider = screen.getByRole('slider');
    
    // Change the slider value to 'night' (value 3)
    fireEvent.change(slider, { target: { value: 3 } });
    
    // Check that onLightPresetChange was called with 'night'
    expect(mockOnLightPresetChange).toHaveBeenCalledWith('night');
  });

  test('renders with the correct preset selected', () => {
    // Test with 'dawn' preset
    const { rerender } = renderWithTheme(
      <LightTimeControl
        lightPreset="dawn"
        onLightPresetChange={mockOnLightPresetChange}
        showHeatMap={false}
        showPlantingZones={false}
        showTreeEquity={false}
      />
    );
    
    // Click the button to expand
    const button = screen.getByLabelText('light-time');
    fireEvent.click(button);
    
    // Get the slider
    const slider = screen.getByRole('slider');
    expect(slider).toHaveValue('0');
    
    // Test with 'night' preset
    rerender(
      <ThemeProvider theme={theme}>
        <LightTimeControl
          lightPreset="night"
          onLightPresetChange={mockOnLightPresetChange}
          showHeatMap={false}
          showPlantingZones={false}
          showTreeEquity={false}
        />
      </ThemeProvider>
    );
    
    // Get the slider again
    const updatedSlider = screen.getByRole('slider');
    expect(updatedSlider).toHaveValue('3');
  });
});
