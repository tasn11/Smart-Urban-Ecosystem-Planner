import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  useTheme,
  Collapse,
  IconButton,
  Divider
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  LocationOn as LocationIcon
} from '@mui/icons-material';
import {
  Co2 as Co2Icon,
  Thermostat as TemperatureIcon,
  Air as AirIcon,
  BoltOutlined as EnergyIcon
} from '@mui/icons-material';
import { EnvironmentalOutcome, SelectedArea } from '../types';

interface EnvironmentalOutcomesProps {
  outcomes: EnvironmentalOutcome[];
  selectedArea?: SelectedArea | null;
  visible?: boolean;
  expanded?: boolean;
  setExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
}

const EnvironmentalOutcomes: React.FC<EnvironmentalOutcomesProps> = ({ 
  outcomes, 
  selectedArea = null,
  visible = true,
  expanded: externalExpanded,
  setExpanded: externalSetExpanded
}) => {
  const theme = useTheme();
  const [internalExpanded, setInternalExpanded] = useState(false);
  
  // Use external state if provided, otherwise use internal state
  const expanded = externalExpanded !== undefined ? externalExpanded : internalExpanded;
  const setExpanded = externalSetExpanded || setInternalExpanded;

  // Function to get the appropriate icon for each outcome
  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'co2':
        return <Co2Icon fontSize="large" sx={{ color: theme.palette.success.main }} />;
      case 'temperature':
        return <TemperatureIcon fontSize="large" sx={{ color: theme.palette.error.main }} />;
      case 'air':
        return <AirIcon fontSize="large" sx={{ color: theme.palette.info.main }} />;
      case 'energy':
        return <EnergyIcon fontSize="large" sx={{ color: theme.palette.warning.main }} />;
      default:
        return null;
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        maxHeight: '30vh', // Limit height to 30% of viewport height
        zIndex: 1000,
        borderRadius: 2,
        overflow: 'hidden',
        display: visible ? 'flex' : 'none',
        flexDirection: 'column'
      }}
    >
      <Box
        sx={{
          p: 2,
          bgcolor: 'primary.main',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Typography variant="h6" component="h2" fontWeight="bold">
          Environmental Outcomes
        </Typography>
        <IconButton
          size="small"
          onClick={() => setExpanded(!expanded)}
          sx={{ color: 'white' }}
        >
          {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
      </Box>
      <Collapse in={expanded}>
        <Box 
          sx={{ 
            p: 2,
            maxHeight: 'calc(30vh - 64px)', // 30% of viewport height minus header height
            overflowY: 'auto',
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#f1f1f1',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#c1c1c1',
              borderRadius: '4px',
              '&:hover': {
                backgroundColor: '#a8a8a8',
              },
            },
          }}
        >
          {selectedArea && (
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <LocationIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="subtitle2" fontWeight="bold">
                  Selected Planting Area
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ ml: 4, fontFamily: 'monospace', fontSize: '0.8rem' }}>
                {selectedArea.coordinates.map((coord, index) => (
                  <span key={index}>
                    [{coord[0].toFixed(6)}, {coord[1].toFixed(6)}]
                    {index < selectedArea.coordinates.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </Typography>
              {selectedArea.area && (
                <Typography variant="body2" sx={{ ml: 4, mt: 1 }}>
                  Area: {selectedArea.area.toFixed(2)} m²
                </Typography>
              )}
              <Divider sx={{ my: 2 }} />
            </Box>
          )}
          
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-around',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2
            }}
          >
            {outcomes.map((outcome) => (
              <Box
                key={outcome.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 1,
                  width: { xs: '100%', sm: '45%', md: '22%' }
                }}
              >
                {getIcon(outcome.icon)}
                <Typography variant="h5" component="p" fontSize="medium" sx={{ mt: 1, fontWeight: 'bold' }}>
                  {outcome.value} {outcome.unit}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {outcome.name}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Collapse>
    </Paper>
  );
};

export default EnvironmentalOutcomes;
