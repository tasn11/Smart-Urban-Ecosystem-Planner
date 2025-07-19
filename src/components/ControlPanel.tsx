import React, { useState } from 'react';
import {
  Box,
  Typography,
  Slider,
  TextField,
  FormControlLabel,
  Switch,
  Paper,
  Collapse,
  IconButton,
  InputAdornment,
  Stack
} from '@mui/material';
import Logo from './Logo';
import {
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  ForestOutlined as TreeIcon,
  AttachMoney as BudgetIcon,
  AccessTime as TimelineIcon,
  Layers as LayersIcon,
  Thermostat as HeatMapIcon
} from '@mui/icons-material';
import { TreeData } from '../types';

interface ControlPanelProps {
  treeData: TreeData;
  onTreeDataChange: (data: TreeData) => void;
  showHeatMap: boolean;
  onHeatMapToggle: () => void;
  showPlantingZones: boolean;
  onPlantingZonesToggle: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  treeData,
  onTreeDataChange,
  showHeatMap,
  onHeatMapToggle,
  showPlantingZones,
  onPlantingZonesToggle
}) => {
  const [expanded, setExpanded] = useState(true);

  const handleTreeCountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value) || 0;
    onTreeDataChange({ ...treeData, count: value });
  };

  const handleBudgetChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value) || 0;
    onTreeDataChange({ ...treeData, budget: value });
  };

  const handleTimelineChange = (_event: Event, value: number | number[]) => {
    onTreeDataChange({ ...treeData, timeline: value as number });
  };

  return (
    <Paper
      elevation={3}
      sx={{
        position: 'absolute',
        top: 20,
        left: 20,
        width: 320,
        borderRadius: 2,
        overflow: 'hidden'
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
          {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
      </Box>

      {/* Collapsible Content */}
      <Collapse in={expanded}>
        <Box 
          sx={{ 
            p: 2,
            maxHeight: 'calc(60vh - 64px)', // 60% of viewport height minus header height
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
          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
            Planning Parameters
          </Typography>

          {/* Tree Count */}
          <Stack spacing={2} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TreeIcon color="primary" />
              <Typography>Number of Trees</Typography>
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
          <Stack spacing={2} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <BudgetIcon color="primary" />
              <Typography>Budget</Typography>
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
          </Stack>

          {/* Timeline */}
          <Stack spacing={2} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TimelineIcon color="primary" />
              <Typography>Timeline (months)</Typography>
            </Box>
            <Box sx={{ px: 1 }}>
              <Slider
                value={treeData.timeline}
                onChange={handleTimelineChange}
                min={1}
                max={60}
                step={1}
                marks={[
                  { value: 1, label: '1m' },
                  { value: 12, label: '1y' },
                  { value: 36, label: '3y' },
                  { value: 60, label: '5y' }
                ]}
                valueLabelDisplay="auto"
              />
            </Box>
          </Stack>

          <Typography variant="subtitle1" gutterBottom fontWeight="bold" sx={{ mt: 3 }}>
            Map Layers
          </Typography>

          {/* Heat Map Toggle */}
          <FormControlLabel
            control={
              <Switch
                checked={showHeatMap}
                onChange={onHeatMapToggle}
                color="primary"
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <HeatMapIcon color="primary" />
                <Typography>Temperature Heat Map</Typography>
              </Box>
            }
            sx={{ display: 'flex', mb: 1 }}
          />

          {/* Planting Zones Toggle */}
          <FormControlLabel
            control={
              <Switch
                checked={showPlantingZones}
                onChange={onPlantingZonesToggle}
                color="primary"
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LayersIcon color="primary" />
                <Typography>Planting Zones</Typography>
              </Box>
            }
            sx={{ display: 'flex' }}
          />
        </Box>
      </Collapse>
    </Paper>
  );
};

export default ControlPanel;
