import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import InfoDialogs from '../components/InfoDialogs';

describe('InfoDialogs Component', () => {
  const mockHandleCloseDialog = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders nothing when no dialog is open', () => {
    render(<InfoDialogs openDialog={null} handleCloseDialog={mockHandleCloseDialog} />);
    
    // Check that no dialog titles are visible
    expect(screen.queryByText('Temperature Heat Map')).not.toBeInTheDocument();
    expect(screen.queryByText('No Planting Zone')).not.toBeInTheDocument();
    expect(screen.queryByText('Tree Equity')).not.toBeInTheDocument();
  });

  test('renders heat map dialog when openDialog is "heatMap"', () => {
    render(<InfoDialogs openDialog="heatMap" handleCloseDialog={mockHandleCloseDialog} />);
    
    // Check that the heat map dialog is visible
    expect(screen.getByText('Temperature Heat Map')).toBeInTheDocument();
    expect(screen.getByText(/Urban heat islands form in areas/)).toBeInTheDocument();
    
    // Check that other dialogs are not visible
    expect(screen.queryByText('No Planting Zone')).not.toBeInTheDocument();
    expect(screen.queryByText('Tree Equity')).not.toBeInTheDocument();
  });

  test('renders planting zones dialog when openDialog is "plantingZones"', () => {
    render(<InfoDialogs openDialog="plantingZones" handleCloseDialog={mockHandleCloseDialog} />);
    
    // Check that the planting zones dialog is visible
    expect(screen.getByText('No Planting Zone')).toBeInTheDocument();
    expect(screen.getByText(/Underground utility corridors/)).toBeInTheDocument();
    
    // Check that other dialogs are not visible
    expect(screen.queryByText('Temperature Heat Map')).not.toBeInTheDocument();
    expect(screen.queryByText('Tree Equity')).not.toBeInTheDocument();
  });

  test('renders tree equity dialog when openDialog is "treeEquity"', () => {
    render(<InfoDialogs openDialog="treeEquity" handleCloseDialog={mockHandleCloseDialog} />);
    
    // Check that the tree equity dialog is visible
    expect(screen.getByText('Tree Equity')).toBeInTheDocument();
    expect(screen.getByText(/Tree equity is achieved when tree canopy cover/)).toBeInTheDocument();
    
    // Check that other dialogs are not visible
    expect(screen.queryByText('Temperature Heat Map')).not.toBeInTheDocument();
    expect(screen.queryByText('No Planting Zone')).not.toBeInTheDocument();
  });

  test('calls handleCloseDialog when close button is clicked', () => {
    render(<InfoDialogs openDialog="heatMap" handleCloseDialog={mockHandleCloseDialog} />);
    
    // Find and click the close button
    const closeButton = screen.getByText('Close');
    fireEvent.click(closeButton);
    
    // Check that handleCloseDialog was called
    expect(mockHandleCloseDialog).toHaveBeenCalledTimes(1);
  });

  test('renders external links in dialogs', () => {
    render(<InfoDialogs openDialog="heatMap" handleCloseDialog={mockHandleCloseDialog} />);
    
    // Check that the link is rendered
    const link = screen.getByText('NASA Heat Exposure Data');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://ladsweb.modaps.eosdis.nasa.gov/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
  });
});
