import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  useTheme,
  Collapse,
  IconButton,
  Divider,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Tooltip
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  LocationOn as LocationIcon,
  Info as InfoIcon
} from '@mui/icons-material';
import {
  Co2 as Co2Icon,
  Thermostat as TemperatureIcon,
  Air as AirIcon,
  BoltOutlined as EnergyIcon,
  Park as TreeIcon
} from '@mui/icons-material';
import { EnvironmentalOutcome, SelectedArea, TreeRecommendationData, TreeSpecies } from '../types';
import { predictEnvironmentalOutcomes } from '../backend/API_Call';
import { getTreeRecommendation } from '../backend/TreeRecommendationBackup';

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
  const [treeRecommendations, setTreeRecommendations] = useState<TreeRecommendationData | null>(null);
  const [co2Prediction, setCo2Prediction] = useState<number | null>(null);
  const [temperaturePrediction, setTemperaturePrediction] = useState<number | null>(null);
  const [energySavingsPrediction, setEnergySavingsPrediction] = useState<number | null>(null);
  const [stormwaterPrediction, setStormwaterPrediction] = useState<number | null>(null);
  const [recommendedSpecies, setRecommendedSpecies] = useState<string[]>([]);
  const [reasoningForPredictions, setReasoningForPredictions] = useState<string | null>(null);
  const [neighborhood, setNeighborhood] = useState<string | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  
  // Use external state if provided, otherwise use internal state
  const expanded = externalExpanded !== undefined ? externalExpanded : internalExpanded;
  const setExpanded = externalSetExpanded || setInternalExpanded;

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  // Format the reasoning text for better readability
  const formatReasoningText = (text: string | null) => {
    if (!text) return null;
    
    // Split by sentences and add line breaks for readability
    const sentences = text.split('. ');
    let formattedText = '';
    
    sentences.forEach((sentence, index) => {
      formattedText += sentence;
      if (index < sentences.length - 1) {
        formattedText += '. ';
        if ((index + 1) % 2 === 0) {
          formattedText += '\n\n';
        }
      }
    });
    
    return formattedText;
  };

  // Fetch tree recommendations and CO2 prediction when selectedArea or treeCount changes
  useEffect(() => {
    console.log("selected coordinates:", selectedArea?.coordinates)
    // Set loading state to true immediately when selectedArea or treeCount changes
    setDataLoading(true);
    
    const fetchData = async () => {
      if (selectedArea && selectedArea.coordinates && selectedArea.coordinates.length > 0) {
        try {
          // Get predictions
          const prediction = await predictEnvironmentalOutcomes(treeCount, selectedArea.coordinates);
          setCo2Prediction(prediction.co2_model_prediction);
          setNeighborhood(prediction.neighborhood);
          
          // Extract Bedrock prediction data
          if (prediction.bedrock_prediction && prediction.bedrock_prediction.body) {
            try {
              const bedrockData = JSON.parse(prediction.bedrock_prediction.body);
              if (bedrockData) {
                setTemperaturePrediction(bedrockData.temperature_reduction_celsius);
                setEnergySavingsPrediction(bedrockData.energy_savings_kwh_per_year);
                setStormwaterPrediction(bedrockData.stormwater_managed_m3_per_year);
                setRecommendedSpecies(bedrockData.recommended_species || []);
                setReasoningForPredictions(bedrockData.reasoning_for_predictions);
              }
            } catch (err) {
              console.error("Failed to parse bedrock_prediction.body", err);
            }
          }
          // Get tree recommendations
          const treeRecData = await getTreeRecommendation();
          setTreeRecommendations(treeRecData);
          
        } catch (err) {
          console.error('Failed to fetch data:', err);
        } finally {
          setDataLoading(false);
        }
      } else {
        // If there's no selected area, don't show loading state
        setDataLoading(false);
      }
    };

    // Small delay to ensure loading state is applied before fetching data
    const timer = setTimeout(() => {
      fetchData();
    }, 100);
    
    return () => clearTimeout(timer);
  }, [selectedArea, treeCount]);

  // Update the outcomes with the predictions if available
  const updatedOutcomes = outcomes.map(outcome => {
    if (outcome.id === 'co2' && co2Prediction !== null) {
      return { ...outcome, value: Math.round(co2Prediction) };
    }
    if (outcome.id === 'temperature' && temperaturePrediction !== null) {
      return { ...outcome, value: temperaturePrediction };
    }
    if (outcome.id === 'energy' && energySavingsPrediction !== null) {
      return { ...outcome, value: energySavingsPrediction };
    }
    if (outcome.id === 'water' && stormwaterPrediction !== null) {
      return { ...outcome, value: stormwaterPrediction };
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

  // Format the reasoning text for display
  const formattedReasoning = formatReasoningText(reasoningForPredictions);

  return (
    <>
      <Paper
        elevation={3}
        sx={{
          position: 'absolute',
          bottom: 16, // Add padding from bottom of screen
          left: 16, // Add padding from left of screen
          right: 16, // Add padding from right of screen
          height: 'auto', // Auto height based on content
          maxHeight: expanded ? '80vh' : 'auto', // Maximum height constraint
          zIndex: 1000,
          borderRadius: { xs: '16px 16px 0 0', md: '16px 16px 0 0' }, // Rounded corners only at the top
          overflow: 'hidden',
          display: visible ? 'flex' : 'none',
          flexDirection: 'column',
          transition: 'all 0.3s ease-in-out' // Smooth transition for height changes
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
          {dataLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4, flexDirection: 'column' }}>
              <CircularProgress size={40} sx={{ mb: 2 }} />
              <Typography variant="body1">Calculating environmental outcomes...</Typography>
            </Box>
          ) : (
          <Box 
            sx={{ 
              p: 2,
              maxHeight: 'calc(80vh - 64px)', // Maximum height constraint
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
                {selectedArea.coordinates && (
                  <Typography variant="body2" sx={{ ml: 4, mt: 1 }}>
                    Neighborhood: {neighborhood}
                  </Typography>
                )}
                {selectedArea.area && (
                  <Typography variant="body2" sx={{ ml: 4, mt: 1 }}>
                    Area: {selectedArea.area.toFixed(2)} m²
                  </Typography>
                )}
                <Divider sx={{ my: 2 }} />
              </Box>
            )}
            
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
              {/* Environmental Outcomes Section - Left Side */}
              <Box sx={{ 
                flex: '1 1 70%',
                pr: { xs: 0, md: 2 },
                position: 'relative'
              }}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: { xs: 1, sm: 0 }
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
                        width: { xs: '48%', sm: '24%' }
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
                
                {/* Information icon at the bottom of predictions */}
                {reasoningForPredictions && (
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 3, justifyContent: 'flex-start' }}>
                    <Tooltip 
                      title="Hover for details. Click for full explanation." 
                      arrow 
                      placement="top"
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={handleOpenDialog}>
                        <InfoIcon 
                          fontSize="small" 
                          sx={{ 
                            color: theme.palette.primary.main,
                            mr: 1
                          }} 
                        />
                        <Typography variant="body2" color="primary">
                          Prediction Methodology
                        </Typography>
                      </Box>
                    </Tooltip>
                  </Box>
                )}
              </Box>
              
              {/* Tree Recommendations Section - Right Side */}
              <Box sx={{ 
                flex: '1 1 30%',
                pl: { xs: 0, md: 2 },
                mt: { xs: 3, md: 0 },
                borderLeft: { xs: 'none', md: `1px solid ${theme.palette.divider}` }
              }}>
                
                <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                  Recommended Tree Species
                </Typography>
                
                <Box component="ul" sx={{ pl: 2, mt: 1 }}>
                  {/* Use Bedrock recommended species if available, otherwise use recommendations */}
                  {recommendedSpecies.length > 0 ? (
                    recommendedSpecies.map((species: string, index: number) => (
                      <Box component="li" key={index} sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                        <TreeIcon color="primary" sx={{ mr: 1, fontSize: 'small' }} />
                        <Typography variant="body1">
                          {species}
                        </Typography>
                      </Box>
                    ))
                  ) : (
                    treeRecommendations && treeRecommendations.species.map((species: TreeSpecies, index: number) => (
                      <Box component="li" key={index} sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                        <TreeIcon color="primary" sx={{ mr: 1, fontSize: 'small' }} />
                        <Typography variant="body1">
                          {species.name}
                        </Typography>
                      </Box>
                    ))
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
          )}
        </Collapse>
      </Paper>

      {/* Prediction Reasoning Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="prediction-reasoning-dialog-title"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="prediction-reasoning-dialog-title" sx={{ bgcolor: theme.palette.primary.main, color: 'white' }}>
          Environmental Prediction Details
        </DialogTitle>
        <DialogContent dividers sx={{ p: 3 }}>
          {reasoningForPredictions && (
            <Box>
              <Typography variant="h6" gutterBottom color="primary">
                Methodology & Data Sources
              </Typography>
              
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, fontSize: '1.05rem', whiteSpace: 'pre-line' }}>
                {formattedReasoning}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default EnvironmentalOutcomes;
