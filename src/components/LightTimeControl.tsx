import React, { useState } from 'react';
import {
  Box,
  Paper,
  Slider,
  Tooltip,
  Fab,
  IconButton
} from '@mui/material';
import {
  WbTwilight as DawnIcon,
  WbSunny as DayIcon,
  Brightness3 as DuskIcon,
  NightsStay as NightIcon,
  LightMode as LightIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { LightPreset } from '../types';

interface LightTimeControlProps {
  lightPreset: LightPreset;
  onLightPresetChange: (preset: LightPreset) => void;
  showHeatMap: boolean;
  showPlantingZones: boolean;
  showTreeEquity: boolean;
}

const LightTimeControl: React.FC<LightTimeControlProps> = ({
  lightPreset,
  onLightPresetChange,
  showHeatMap,
  showPlantingZones,
  showTreeEquity
}) => {
  const [expanded, setExpanded] = useState(false);
  
  const handleToggleExpand = () => {
    setExpanded(!expanded);
  };

  // Map preset names to slider values
  const presetToValue = {
    dawn: 0,
    day: 1,
    dusk: 2,
    night: 3
  };

  // Map slider values to preset names
  const valueToPreset: Record<number, LightPreset> = {
    0: 'dawn',
    1: 'day',
    2: 'dusk',
    3: 'night'
  };

  // Handle slider change
  const handleChange = (_event: Event, value: number | number[]) => {
    const newValue = typeof value === 'number' ? value : value[0];
    const roundedValue = Math.round(newValue);
    onLightPresetChange(valueToPreset[roundedValue]);
  };

  // Only show the control when no toggles are active (basic map layer)
  if (showHeatMap || showPlantingZones || showTreeEquity) {
    return null;
  }

  // Collapsed view - just a sun icon
  if (!expanded) {
    return (
      <Box
        sx={{
          position: 'absolute',
          top: 80,
          left: 60,
          zIndex: 999
        }}
      >
        <Tooltip
          title="Adjust the time of day to see how lighting conditions affect the urban environment"
          arrow
          placement="top"
        >
          <Fab
            aria-label="light-time"
            onClick={handleToggleExpand}
            size="medium"
            sx={{ 
              bgcolor: '#FFD700', 
              '&:hover': { bgcolor: '#FFC000' },
              boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
            }}
          >
            <LightIcon sx={{ color: '#383838ff' }} />
          </Fab>
        </Tooltip>
      </Box>
    );
  }

  // Expanded view - slider control
  return (
    <Paper
      elevation={3}
      sx={{
        position: 'absolute',
        top: 70,
        left: 50, // Position to the right of the navigation controls
        width: 240,
        borderRadius: 2,
        overflow: 'hidden',
        zIndex: 999,
        boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        backgroundColor: 'rgba(255, 255, 255, 0.9)'
      }}
    >
      {/* Slider with close button in the corner */}
      <Box sx={{ p: 2, pt: 3, position: 'relative' }}>
        <IconButton
          size="small"
          onClick={handleToggleExpand}
          sx={{ 
            position: 'absolute', 
            top: 0, 
            right: 0, 
            padding: '2px',
            zIndex: 1
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
        <Box sx={{ px: 1 }}>
          <Slider
            value={presetToValue[lightPreset]}
            onChange={handleChange}
            min={0}
            max={3}
            step={1}
            sx={{
              color: '#FFD700', // Yellow color as requested
              transition: 'all 0.3s ease-in-out', // Add smooth transition
              '& .MuiSlider-thumb': {
                backgroundColor: '#FFD700',
                transition: 'all 0.3s ease-in-out', // Add smooth transition
                '&:hover, &.Mui-focusVisible': {
                  boxShadow: '0px 0px 0px 8px rgba(255, 215, 0, 0.16)'
                }
              },
              '& .MuiSlider-track': {
                backgroundColor: '#FFD700',
                height: 4,
                transition: 'all 0.3s ease-in-out' // Add smooth transition
              },
              '& .MuiSlider-rail': {
                backgroundColor: 'rgba(56, 56, 56, 0.57)',
                height: 4,
                transition: 'all 0.3s ease-in-out' // Add smooth transition
              },
              '& .MuiSlider-mark': {
                backgroundColor: '#FFD700',
                height: 8,
                width: 8,
                borderRadius: '50%',
                transition: 'all 0.3s ease-in-out' // Add smooth transition
              }
            }}
            marks={[
              {
                value: 0,
                label: (
                  <Tooltip title="Dawn" arrow>
                    <DawnIcon fontSize="small" />
                  </Tooltip>
                )
              },
              {
                value: 1,
                label: (
                  <Tooltip title="Day" arrow>
                    <DayIcon fontSize="small" />
                  </Tooltip>
                )
              },
              {
                value: 2,
                label: (
                  <Tooltip title="Dusk" arrow>
                    <DuskIcon fontSize="small" />
                  </Tooltip>
                )
              },
              {
                value: 3,
                label: (
                  <Tooltip title="Night" arrow>
                    <NightIcon fontSize="small" />
                  </Tooltip>
                )
              }
            ]}
          />
        </Box>
      </Box>
    </Paper>
  );
};

export default LightTimeControl;
