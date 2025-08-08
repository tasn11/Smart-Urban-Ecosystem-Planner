import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material';
import EnvironmentalOutcomes from '../components/EnvironmentalOutcomes';
import { EnvironmentalOutcome, SelectedArea } from '../types';
import * as API_Call from '../backend_calls/API_Call';
import * as TreeRecommendation from '../backend_calls/TreeRecommendationBackup';

// Mock the API calls
jest.mock('../backend_calls/API_Call', () => ({
  predictEnvironmentalOutcomes: jest.fn(),
}));

jest.mock('../backend_calls/TreeRecommendationBackup', () => ({
  getTreeRecommendation: jest.fn(),
}));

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

describe('EnvironmentalOutcomes Component', () => {
  // Mock props
  const mockOutcomes: EnvironmentalOutcome[] = [
    {
      id: 'co2',
      name: 'CO₂ Reduction',
      value: 500,
      unit: 'kg/year',
      icon: 'co2'
    },
    {
      id: 'temperature',
      name: 'Temperature Reduction',
      value: 0.5,
      unit: '°C',
      icon: 'temperature'
    },
    {
      id: 'energy',
      name: 'Energy Savings',
      value: 1250,
      unit: 'kWh/year',
      icon: 'energy'
    },
    {
      id: 'water',
      name: 'Stormwater Managed',
      value: 230,
      unit: 'm³/year',
      icon: 'air'
    }
  ];

  const mockSelectedArea: SelectedArea = {
    coordinates: [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]],
    area: 1000,
  };

  const mockSetExpanded = jest.fn();

  // Mock API responses
  const mockPredictionResponse = {
    co2_model_prediction: 600,
    neighborhood: 'Test Neighborhood',
    bedrock_prediction: {
      body: JSON.stringify({
        temperature_reduction_celsius: 0.6,
        energy_savings_kwh_per_year: 1300,
        stormwater_managed_m3_per_year: 240,
        recommended_species: ['Oak', 'Maple', 'Pine'],
        reasoning_for_predictions: 'This is a test reasoning for predictions.'
      })
    }
  };

  const mockTreeRecommendationResponse = {
    co2_kg_per_year: 600,
    energy_savings_kwh: {
      cooling: 800,
      heating: 500
    },
    species: [
      { name: 'Oak', reason: 'Good for urban environments' },
      { name: 'Maple', reason: 'Native to the region' },
      { name: 'Pine', reason: 'Drought resistant' }
    ]
  };

  beforeEach(() => {
    jest.clearAllMocks();
    // Setup mock API responses
    (API_Call.predictEnvironmentalOutcomes as jest.Mock).mockResolvedValue(mockPredictionResponse);
    (TreeRecommendation.getTreeRecommendation as jest.Mock).mockResolvedValue(mockTreeRecommendationResponse);
  });

  test('renders with default props and no selected area', () => {
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
      />
    );
    
    // Check that the component renders with the correct title
    expect(screen.getByText('Environmental Outcomes')).toBeInTheDocument();
    
    // Check that the expand/collapse button is rendered
    expect(screen.getByTestId('ExpandLessIcon')).toBeInTheDocument();
  });

  test('toggles expansion when header button is clicked', () => {
    // Create a mock function to track state changes
    const mockSetExpanded = jest.fn();
    
    // Set expanded prop to true to ensure content is initially expanded
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        expanded={true}
        setExpanded={mockSetExpanded}
      />
    );
    
    // Wait for the component to render with expanded content
    const expandButton = screen.getByTestId('ExpandMoreIcon').closest('button');
    expect(expandButton).toBeInTheDocument();
    
    // Click the expand/collapse button
    if (expandButton) {
      fireEvent.click(expandButton);
    }
    
    // Check that setExpanded was called with false (to collapse)
    expect(mockSetExpanded).toHaveBeenCalledWith(false);
  });

  test('uses external expanded state when provided', () => {
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        expanded={false}
        setExpanded={mockSetExpanded}
      />
    );
    
    // Check that the content is initially collapsed
    expect(screen.queryByText('CO₂ Reduction')).not.toBeInTheDocument();
    
    // Click the expand/collapse button
    const expandButton = screen.getByTestId('ExpandLessIcon').closest('button');
    if (expandButton) {
      fireEvent.click(expandButton);
    }
    
    // Check that setExpanded was called with true
    expect(mockSetExpanded).toHaveBeenCalledWith(true);
  });

  test('shows loading state when selectedArea is provided', async () => {
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        selectedArea={mockSelectedArea}
      />
    );
    
    // Check that loading state is shown
    expect(screen.getByText('Calculating environmental outcomes...')).toBeInTheDocument();
    
    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText('Calculating environmental outcomes...')).not.toBeInTheDocument();
    });
  });

  test('displays selected area information when provided', async () => {
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        selectedArea={mockSelectedArea}
      />
    );
    
    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText('Calculating environmental outcomes...')).not.toBeInTheDocument();
    });
    
    // Check that selected area information is displayed
    expect(screen.getByText('Selected Planting Area')).toBeInTheDocument();
    expect(screen.getByText(/Neighborhood: Test Neighborhood/)).toBeInTheDocument();
    expect(screen.getByText(/Area: 1000.00 m²/)).toBeInTheDocument();
  });

  test('displays updated outcomes with prediction data', async () => {
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        selectedArea={mockSelectedArea}
      />
    );
    
    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText('Calculating environmental outcomes...')).not.toBeInTheDocument();
    });
    
    // Check that outcomes are updated with prediction data
    expect(screen.getByText('600 kg/year')).toBeInTheDocument(); // CO2
    expect(screen.getByText('0.6 °C')).toBeInTheDocument(); // Temperature
    expect(screen.getByText('1300 kWh/year')).toBeInTheDocument(); // Energy
    expect(screen.getByText('240 m³/year')).toBeInTheDocument(); // Water
  });

  test('displays recommended tree species', async () => {
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        selectedArea={mockSelectedArea}
      />
    );
    
    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText('Calculating environmental outcomes...')).not.toBeInTheDocument();
    });
    
    // Check that recommended tree species are displayed
    expect(screen.getByText('Recommended Tree Species')).toBeInTheDocument();
    expect(screen.getByText('Oak')).toBeInTheDocument();
    expect(screen.getByText('Maple')).toBeInTheDocument();
    expect(screen.getByText('Pine')).toBeInTheDocument();
  });

  test('opens prediction methodology dialog when info button is clicked', async () => {
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        selectedArea={mockSelectedArea}
      />
    );
    
    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText('Calculating environmental outcomes...')).not.toBeInTheDocument();
    });
    
    // Find and click the prediction methodology button
    const methodologyButton = screen.getByText('Prediction Methodology');
    fireEvent.click(methodologyButton);
    
    // Check that the dialog is opened
    expect(screen.getByText('Environmental Prediction Details')).toBeInTheDocument();
    expect(screen.getByText('Methodology & Data Sources')).toBeInTheDocument();
    expect(screen.getByText('This is a test reasoning for predictions.')).toBeInTheDocument();
    
    // Close the dialog
    const closeButton = screen.getByText('Close');
    fireEvent.click(closeButton);
    
    // Check that the dialog is closed
    await waitFor(() => {
      expect(screen.queryByText('Environmental Prediction Details')).not.toBeInTheDocument();
    });
  });

  test('handles API errors gracefully', async () => {
    // Mock API error
    (API_Call.predictEnvironmentalOutcomes as jest.Mock).mockRejectedValue(new Error('API Error'));
    
    renderWithTheme(
      <EnvironmentalOutcomes
        outcomes={mockOutcomes}
        selectedArea={mockSelectedArea}
      />
    );
    
    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText('Calculating environmental outcomes...')).not.toBeInTheDocument();
    });
    
    // Check that the component still renders with original outcome values
    expect(screen.getByText('500 kg/year')).toBeInTheDocument(); // Original CO2
    expect(screen.getByText('0.5 °C')).toBeInTheDocument(); // Original Temperature
  });
});
