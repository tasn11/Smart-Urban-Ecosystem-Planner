import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

interface MapLegendProps {
  showHeatMap: boolean;
  showPlantingZones: boolean;
  showTreeEquity: boolean;
}

const MapLegend: React.FC<MapLegendProps> = ({ 
  showHeatMap, 
  showPlantingZones, 
  showTreeEquity 
}) => {
  // Only show legend if one of the layers is active
  if (!showHeatMap && !showPlantingZones && !showTreeEquity) {
    return null;
  }

  return (
    <Paper
      elevation={3}
      sx={{
        position: 'absolute',
        top: 10, // Position aligned with the navigation controls
        left: 50, // Position beside the map controls
        borderRadius: 2,
        overflow: 'visible', // Allow content to overflow for vertical titles
        width: 'auto',
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.9)', // Semi-transparent background
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
      }}
    >
      <Box sx={{ p: 1.5, display: 'flex', flexDirection: 'row', gap: 2 }}>
        {/* Heat Map Legend */}
        {showHeatMap && (
          <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            {/* Vertical title */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              width: 30,
              height: 120,
              position: 'relative'
            }}>
              <Typography 
                variant="subtitle2" 
                fontWeight="bold" 
                sx={{ 
                  transform: 'rotate(-90deg)',
                  transformOrigin: 'center center',
                  position: 'absolute',
                  whiteSpace: 'nowrap',
                  textAlign: 'center',
                  width: 120
                }}
              >
                Heat Exposure
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', ml: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>High</Typography>
              <Box
                sx={{
                  width: 20,
                  height: 120,
                  background: 'linear-gradient(to bottom, #F44336, #FF5722, #FF9800, #FFC107, #FFEB3B)',
                  borderRadius: 1,
                  mr: 1,
                  display: 'inline-block',
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>Low</Typography>
            </Box>
          </Box>
        )}

        {/* No Planting Zone Legend */}
        {showPlantingZones && (
          <Box sx={{ ml: 2 }}>
            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>
              No Planting Zone
            </Typography>
            {/* Watermains */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Box
                sx={{
                  width: 20,
                  height: 3,
                  bgcolor: '#2196F3', // Blue
                  mr: 1,
                }}
              />
              <Typography variant="caption">Watermains</Typography>
            </Box>
            
            {/* Utility */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Box
                sx={{
                  width: 20,
                  height: 3,
                  bgcolor: '#F44336', // Red
                  mr: 1,
                }}
              />
              <Typography variant="caption">Utility Lines</Typography>
            </Box>
            
            {/* Sewers */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  bgcolor: '#FF9800', // Orange
                  mr: 1,
                }}
              />
              <Typography variant="caption">Sewers</Typography>
            </Box>
          </Box>
        )}

        {/* Tree Equity Legend */}
        {showTreeEquity && (
          <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
            {/* Vertical title */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              width: 30,
              height: 120,
              position: 'relative'
            }}>
              <Typography 
                variant="subtitle2" 
                fontWeight="bold" 
                sx={{ 
                  transform: 'rotate(-90deg)',
                  transformOrigin: 'center center',
                  position: 'absolute',
                  whiteSpace: 'nowrap',
                  textAlign: 'center',
                  width: 120
                }}
              >
                Tree Equity Score
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', ml: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>100%</Typography>
              <Box
                sx={{
                  width: 20,
                  height: 120,
                  background: 'linear-gradient(to bottom, rgba(255, 193, 7, 0.1), #FFC107, #BF8C00)',
                  borderRadius: 1,
                  mr: 1,
                  display: 'inline-block',
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>&lt;70%</Typography>
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
  );
};

export default MapLegend;
