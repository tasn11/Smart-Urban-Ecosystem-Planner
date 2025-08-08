import React, { useState } from 'react';
import {
  Box,
  Typography,
  // Slider,
  TextField,
  FormControlLabel,
  Switch,
  Paper,
  Collapse,
  IconButton,
  // InputAdornment,
  Stack,
  Tooltip,
  Button
} from '@mui/material';
import AddLocationIcon from '@mui/icons-material/AddLocation';
import InfoDialogs from './InfoDialogs';
import {
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  ForestOutlined as TreeIcon,
  // AttachMoney as BudgetIcon,
  // AccessTime as TimelineIcon,
  Layers as LayersIcon,
  Thermostat as HeatMapIcon,
  Park as TreeEquityIcon,
  InfoOutlined as InfoIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import { TreeData, SelectedArea } from '../types';

interface ControlPanelProps {
  treeData: TreeData;
  onTreeDataChange: (data: TreeData) => void;
  showHeatMap: boolean;
  onHeatMapToggle: () => void;
  showPlantingZones: boolean;
  onPlantingZonesToggle: () => void;
  showTreeEquity?: boolean;
  onTreeEquityToggle?: () => void;
  isDrawingMode?: boolean;
  onDrawingModeToggle?: () => void;
  expanded?: boolean;
  setExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
  selectedArea?: SelectedArea | null;
  onViewResults?: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  treeData,
  onTreeDataChange,
  showHeatMap,
  onHeatMapToggle,
  showPlantingZones,
  onPlantingZonesToggle,
  showTreeEquity = false,
  onTreeEquityToggle = () => {},
  isDrawingMode = false,
  onDrawingModeToggle = () => {},
  expanded: externalExpanded,
  setExpanded: externalSetExpanded,
  selectedArea = null,
  onViewResults = () => {}
}) => {
  const [internalExpanded, setInternalExpanded] = useState(true);
  
  // Use external state if provided, otherwise use internal state
  const expanded = externalExpanded !== undefined ? externalExpanded : internalExpanded;
  const setExpanded = externalSetExpanded || setInternalExpanded;
  const [openDialog, setOpenDialog] = useState<string | null>(null);

  const handleOpenDialog = (dialogId: string) => {
    setOpenDialog(dialogId);
  };

  const handleCloseDialog = () => {
    setOpenDialog(null);
  };

  const handleTreeCountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value) || 0;
    onTreeDataChange({ ...treeData, count: value });
  };

  // const handleBudgetChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const value = parseInt(event.target.value) || 0;
  //   onTreeDataChange({ ...treeData, budget: value });
  // };

  // const handleTimelineChange = (_event: Event, value: number | number[]) => {
  //   onTreeDataChange({ ...treeData, timeline: value as number });
  // };

  return (
    <Paper
      elevation={3}
      sx={{
        position: 'absolute',
        top: 74, // Adjusted position to account for navbar
        right: 20, // Moved to the right side
        width: 320,
        borderRadius: 2,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
          bgcolor: 'primary.main',
          color: 'white'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h6" component="h2" fontWeight="bold">
            Control Panel
          </Typography>
        </Box>
        <IconButton
          size="small"
          onClick={() => setExpanded(!expanded)}
          sx={{ color: 'white' }}
        >
          {expanded ? <ExpandMoreIcon /> : <ExpandLessIcon />}
        </IconButton>
      </Box>

      {/* Collapsible Content */}
      <Collapse in={expanded}>
        <Box 
          sx={{ 
            p: 2,
            pb: 4, // Extra padding at the bottom
            flexGrow: 1, // Take up all available space
            overflowY: 'auto', // Enable vertical scrolling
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
          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
            Map Layers
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
            {/* Heat Map Toggle */}
            <FormControlLabel
              control={
                <Switch
                  checked={showHeatMap}
                  onChange={onHeatMapToggle}
                  color="primary"
                  size="small"
                />
              }
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <HeatMapIcon color="primary" fontSize="small" />
                  <Typography variant="body2">Temperature Heat Map</Typography>
                  <Tooltip 
                    title={
                      <React.Fragment>
                        Shows temperature variations across the city. Helps identify urban heat islands where tree planting can have the most cooling impact.
                        <Button 
                          size="small" 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDialog('heatMap');
                          }}
                          sx={{ 
                            color: '#4ac36cff', 
                            textTransform: 'none', 
                            fontSize: '0.7rem',
                            ml: 1,
                            minWidth: 'auto',
                            p: '2px 4px',
                            fontWeight: 'bold'
                          }}
                        >
                          more
                        </Button>
                      </React.Fragment>
                    } 
                    arrow 
                    placement="top"
                  >
                    <InfoIcon color="action" fontSize="small" sx={{ cursor: 'help' }} />
                  </Tooltip>
                </Box>
              }
              sx={{ m: 0 }}
            />

            {/* Planting Zones Toggle */}
            <FormControlLabel
              control={
                <Switch
                  checked={showPlantingZones}
                  onChange={onPlantingZonesToggle}
                  color="primary"
                  size="small"
                />
              }
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LayersIcon color="primary" fontSize="small" />
                  <Typography variant="body2">No Planting Zone</Typography>
                  <Tooltip 
                    title={
                      <React.Fragment>
                        Highlights areas where tree planting is restricted due to underground utilities, infrastructure, or other constraints.
                        <Button 
                          size="small" 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDialog('plantingZones');
                          }}
                          sx={{ 
                            color: '#4ac36cff', 
                            textTransform: 'none', 
                            fontSize: '0.7rem',
                            ml: 1,
                            minWidth: 'auto',
                            p: '2px 4px',
                            fontWeight: 'bold'
                          }}
                        >
                          more
                        </Button>
                      </React.Fragment>
                    } 
                    arrow 
                    placement="top"
                  >
                    <InfoIcon color="action" fontSize="small" sx={{ cursor: 'help' }} />
                  </Tooltip>
                </Box>
              }
              sx={{ m: 0 }}
            />

            {/* Tree Equity Toggle */}
            <FormControlLabel
              control={
                <Switch
                  checked={showTreeEquity}
                  onChange={onTreeEquityToggle}
                  color="primary"
                  size="small"
                />
              }
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TreeEquityIcon color="primary" fontSize="small" />
                  <Typography variant="body2">Tree Equity</Typography>
                  <Tooltip 
                    title={
                      <React.Fragment>
                        Displays tree canopy coverage across different neighborhoods, highlighting areas with low tree equity that need prioritization.
                        <Button 
                          size="small" 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDialog('treeEquity');
                          }}
                          sx={{ 
                            color: '#4ac36cff', 
                            textTransform: 'none', 
                            fontSize: '0.7rem',
                            ml: 1,
                            minWidth: 'auto',
                            p: '2px 4px',
                            fontWeight: 'bold'
                          }}
                        >
                          more
                        </Button>
                      </React.Fragment>
                    } 
                    arrow 
                    placement="top"
                  >
                    <InfoIcon color="action" fontSize="small" sx={{ cursor: 'help' }} />
                  </Tooltip>
                </Box>
              }
              sx={{ m: 0 }}
            />
          </Box>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
            Planning Parameters
          </Typography>

          {/* Tree Count */}
          <Stack spacing={1} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TreeIcon color="primary" fontSize="small" />
              <Typography variant="body2">Number of Trees</Typography>
            </Box>
            <TextField
              fullWidth
              variant="outlined"
              type="number"
              value={treeData.count}
              onChange={handleTreeCountChange}
              InputProps={{
                inputProps: { min: 0 }
              }}
              size="small"
            />
          </Stack>

          {/* Budget */}
          {/* <Stack spacing={1} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <BudgetIcon color="primary" fontSize="small" />
              <Typography variant="body2">Budget</Typography>
            </Box>
            <TextField
              fullWidth
              variant="outlined"
              type="number"
              value={treeData.budget}
              onChange={handleBudgetChange}
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
                inputProps: { min: 0 }
              }}
              size="small"
            />
          </Stack> */}

          {/* Timeline - Simplified
          <Stack spacing={1} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TimelineIcon color="primary" fontSize="small" />
              <Typography variant="body2">Timeline: {treeData.timeline} months</Typography>
            </Box>
            <Box sx={{ px: 1 }}>
              <Slider
                value={treeData.timeline}
                onChange={handleTimelineChange}
                min={1}
                max={60}
                step={1}
                valueLabelDisplay="auto"
              />
            </Box>
          </Stack> */}

          {/* Select Planting Location Button */}
          <Button
            variant={isDrawingMode ? "contained" : "outlined"}
            color="primary"
            startIcon={<AddLocationIcon />}
            onClick={onDrawingModeToggle}
            fullWidth
            sx={{ 
              mb: 2,
              fontWeight: 'medium',
              borderRadius: '20px',
              textTransform: 'none',
              boxShadow: isDrawingMode ? '0px 2px 4px rgba(0,0,0,0.2)' : '0px 2px 4px rgba(0,0,0,0.1)',
              '&:hover': {
                boxShadow: '0px 3px 6px rgba(0,0,0,0.15)'
              }
            }}
          >
            {isDrawingMode ? "Cancel selection" : "Select planting location"}
          </Button>

          {/* View Results Button - Only shown when an area is selected */}
          {selectedArea && (
            <Button
              variant="contained"
              onClick={onViewResults}
              fullWidth
              endIcon={<ArrowForwardIcon />}
              sx={{ 
                mb: 2,
                fontWeight: 'medium',
                bgcolor: 'primary.main',
                color: 'white',
                borderRadius: '20px',
                textTransform: 'none',
                boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
                '&:hover': {
                  bgcolor: 'primary.dark',
                  boxShadow: '0px 3px 6px rgba(0,0,0,0.15)'
                }
              }}
            >
              View environmental outcomes
            </Button>
          )}

        </Box>
      </Collapse>

      {/* Import InfoDialogs component */}
      <InfoDialogs 
        openDialog={openDialog}
        handleCloseDialog={handleCloseDialog}
      />
    </Paper>
  );
};

export default ControlPanel;
