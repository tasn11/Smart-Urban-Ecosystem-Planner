import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  useTheme,
  Collapse,
  IconButton
} from '@mui/material';
import Logo from './Logo';
import {
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon
} from '@mui/icons-material';
import {
  Co2 as Co2Icon,
  Thermostat as TemperatureIcon,
  Air as AirIcon,
  BoltOutlined as EnergyIcon
} from '@mui/icons-material';
import { EnvironmentalOutcome } from '../types';

interface EnvironmentalOutcomesProps {
  outcomes: EnvironmentalOutcome[];
}

const EnvironmentalOutcomes: React.FC<EnvironmentalOutcomesProps> = ({ outcomes }) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(true);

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
        overflow: 'hidden'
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
            {outcomes.map((outcome, index) => (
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
                <Typography variant="h5" component="p" sx={{ mt: 1, fontWeight: 'bold' }}>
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
