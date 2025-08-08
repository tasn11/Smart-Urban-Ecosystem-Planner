import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material';
import Navbar from '../components/Navbar';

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

describe('Navbar Component', () => {
  test('renders the logo', () => {
    renderWithTheme(<Navbar />);
    const logoElement = screen.getByAltText('Smart Urban Ecosystem Planner Logo');
    expect(logoElement).toBeInTheDocument();
  });

  test('renders the application title', () => {
    renderWithTheme(<Navbar />);
    const titleElement = screen.getByText('Smart Urban Ecosystem Planner');
    expect(titleElement).toBeInTheDocument();
  });

  test('has correct styling and positioning', () => {
    renderWithTheme(<Navbar />);
    const appBar = screen.getByRole('banner');
    expect(appBar).toBeInTheDocument();
    expect(appBar).toHaveStyle('position: absolute');
    expect(appBar).toHaveStyle('z-index: 1300');
  });
});
