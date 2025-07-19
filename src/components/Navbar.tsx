import React from 'react';
import { AppBar, Toolbar, Box, useTheme } from '@mui/material';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const theme = useTheme();
  
  return (
    <AppBar 
      position="absolute" 
      color="primary" 
      elevation={4}
      sx={{ 
        zIndex: 1300,
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderBottom: `1px solid ${theme.palette.divider}`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
      }}
    >
      <Toolbar variant="dense" sx={{ minHeight: 64 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Logo width={40} height={40} />
          <Box 
            component="span" 
            sx={{ 
              ml: 1, 
              fontWeight: 'bold', 
              fontSize: '1.2rem',
              color: theme.palette.primary.main
            }}
          >
            Smart Urban Ecosystem Planner
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
