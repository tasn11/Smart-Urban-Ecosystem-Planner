import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  useTheme,
  Collapse,
  IconButton,
  Divider,
  CircularProgress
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
  BoltOutlined as EnergyIcon,
  Park as TreeIcon
} from '@mui/icons-material';
import { EnvironmentalOutcome, SelectedArea, TreeRecommendationData, TreeSpecies } from '../types';
import { getTreeRecommendation } from '../backend/LlmCall';
import { predictCO2 } from '../backend/API_Call';

interface EnvironmentalOutcomesProps {
  outcomes: EnvironmentalOutcome[];
  selectedArea?: SelectedArea | null;
  visible?: boolean;
  expanded?: boolean;
  setExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
  treeCount?: number;
}

const EnvironmentalOutcomes: React.FC<EnvironmentalOutcomesProps> = ({ 
  outcomes, 
  selectedArea = null,
  visible = true,
  expanded: externalExpanded,
  setExpanded: externalSetExpanded,
  treeCount = 100
}) => {
  const theme = useTheme();
  const [internalExpanded, setInternalExpanded] = useState(false);
  const [recommendations, setRecommendations] = useState<TreeRecommendationData | null>(null);
  const [co2Prediction, setCo2Prediction] = useState<number | null>(null);
  const [co2Loading, setCo2Loading] = useState(true);
  
  // Use external state if provided, otherwise use internal state
  const expanded = externalExpanded !== undefined ? externalExpanded : internalExpanded;
  const setExpanded = externalSetExpanded || setInternalExpanded;

  // Fetch tree recommendations and CO2 prediction when selectedArea or treeCount changes
  useEffect(() => {
    // Set loading state to true immediately when selectedArea or treeCount changes
    setCo2Loading(true);
    
    const fetchData = async () => {
      if (selectedArea && selectedArea.coordinates && selectedArea.coordinates.length > 0) {
        try {
          // Get tree recommendations
          const recData = await getTreeRecommendation();
          setRecommendations(recData);
          
          // Get CO2 prediction
          const prediction = await predictCO2(treeCount, selectedArea.coordinates);
          setCo2Prediction(prediction);
        } catch (err) {
          console.error('Failed to fetch data:', err);
        } finally {
          setCo2Loading(false);
        }
      } else {
        // If there's no selected area, don't show loading state
        setCo2Loading(false);
      }
    };

    // Small delay to ensure loading state is applied before fetching data
    const timer = setTimeout(() => {
      fetchData();
    }, 100);
    
    return () => clearTimeout(timer);
  }, [selectedArea, treeCount]);

  // Update the CO2 outcome with the prediction if available
  const updatedOutcomes = outcomes.map(outcome => {
    if (outcome.id === 'co2' && co2Prediction !== null) {
      return { ...outcome, value: Math.round(co2Prediction) };
    }
    return outcome;
  });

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
        bottom: 0,
        left: 0,
        right: 0,
        height: expanded ? '60vh' : 'auto', // Take up 60% of the viewport height
        zIndex: 1000,
        borderRadius: { xs: '16px 16px 0 0', md: '16px 16px 0 0' }, // Rounded corners only at the top
        overflow: 'hidden',
        display: visible ? 'flex' : 'none',
        flexDirection: 'column',
        transition: 'height 0.3s ease-in-out' // Smooth transition for height changes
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
          {expanded ? <ExpandMoreIcon /> : <ExpandLessIcon />}
        </IconButton>
      </Box>
      <Collapse in={expanded}>
        {co2Loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4, flexDirection: 'column' }}>
            <CircularProgress size={40} sx={{ mb: 2 }} />
            <Typography variant="body1">Calculating environmental outcomes...</Typography>
          </Box>
        ) : (
        <Box 
          sx={{ 
            p: 2,
            height: 'calc(60vh - 64px)', // 60% of viewport height minus header height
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
            {updatedOutcomes.map((outcome) => (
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

          {/* Tree Recommendations Section */}
          {recommendations && (
            <>
              <Divider sx={{ my: 3 }} />
              
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                Recommended Tree Species
              </Typography>
              
              <Box sx={{ mt: 2 }}>
                {recommendations.species.map((species: TreeSpecies, index: number) => (
                  <Box key={index} sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                    <TreeIcon color="primary" sx={{ mr: 1, mt: 0.5 }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {species.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {species.reason}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </>
          )}
        </Box>
        )}
      </Collapse>
    </Paper>
  );
};

export default EnvironmentalOutcomes;
