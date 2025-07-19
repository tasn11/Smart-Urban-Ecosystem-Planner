import React from 'react';
import logo from '../logo.png';

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ width = 100, height = 100, className = '' }) => {
  return (
    <img 
      src={logo} 
      alt="Smart Urban Ecosystem Planner Logo" 
      width={width} 
      height={height}
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
};

export default Logo;
