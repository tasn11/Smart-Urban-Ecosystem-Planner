import React from 'react';
import { render, screen } from '@testing-library/react';
import Logo from '../components/Logo';

describe('Logo Component', () => {
  test('renders with default props', () => {
    render(<Logo />);
    const logoElement = screen.getByAltText('Smart Urban Ecosystem Planner Logo');
    expect(logoElement).toBeInTheDocument();
    expect(logoElement).toHaveAttribute('width', '100');
    expect(logoElement).toHaveAttribute('height', '100');
  });

  test('renders with custom dimensions', () => {
    render(<Logo width={200} height={150} />);
    const logoElement = screen.getByAltText('Smart Urban Ecosystem Planner Logo');
    expect(logoElement).toBeInTheDocument();
    expect(logoElement).toHaveAttribute('width', '200');
    expect(logoElement).toHaveAttribute('height', '150');
  });

  test('applies custom className', () => {
    render(<Logo className="custom-logo-class" />);
    const logoElement = screen.getByAltText('Smart Urban Ecosystem Planner Logo');
    expect(logoElement).toBeInTheDocument();
    expect(logoElement).toHaveClass('custom-logo-class');
  });
});
