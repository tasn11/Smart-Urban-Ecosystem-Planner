import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Box, Typography, Paper } from '@mui/material';
import { MapLocation, LightPreset } from '../types';
import MapLegend from './MapLegend';

// You would normally store this in an environment variable
// For this demo, we're hardcoding it (you should replace with your own token)
mapboxgl.accessToken = 'pk.eyJ1IjoidGFsbW9oYSIsImEiOiJjbWRhbzZvMnYwbGMwMm1wemhrczBsMjFoIn0.OkZluudSkDAwhvMtNaKmgg';

interface MapProps {
  showHeatMap: boolean;
  showPlantingZones: boolean;
  showTreeEquity?: boolean;
  lightPreset?: LightPreset;
}

const Map: React.FC<MapProps> = ({ 
  showHeatMap, 
  showPlantingZones, 
  showTreeEquity = false,
  lightPreset = 'day'
}) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [location] = useState<MapLocation>({
    lat: 43.6532, // Toronto latitude
    lng: -79.3832, // Toronto longitude
    zoom: 12
  });
  const [mapError, setMapError] = useState<boolean>(false);

  // Initialize map
  useEffect(() => {
    if (map.current) return; // Initialize map only once
    
    if (mapContainer.current) {
      try {
        console.log('Initializing map with token:', mapboxgl.accessToken);
        
        map.current = new mapboxgl.Map({
          container: mapContainer.current,
          style: 'mapbox://styles/talmoha/cmdasmyyk002901rv2kcz4koj', // Use the default style
          center: [location.lng, location.lat],
          zoom: location.zoom,
          antialias: true, // Enables antialiasing for smoother rendering
        });

        // Add navigation controls
        map.current.addControl(new mapboxgl.NavigationControl(), 'top-left');
        
        // Handle map load success
        map.current.on('load', () => {
          console.log('Map loaded successfully');
          setMapError(false);
        });
        
        // Handle map load errors with more details
        map.current.on('error', (e) => {
          console.error('Mapbox error event:', e);
          setMapError(true);
        });
      } catch (error) {
        console.error('Error initializing map:', error);
        setMapError(true);
      }
    }
  }, [location]);

  // Handle map layers after map is loaded
  useEffect(() => {
    if (!map.current) return;

    // Define map styles
    const defaultStyleUrl = 'mapbox://styles/talmoha/cmdasmyyk002901rv2kcz4koj';
    const heatMapStyleUrl = 'mapbox://styles/talmoha/cmdatyseb00rz01sab5oqcd47';
    const treeEquityStyleUrl = 'mapbox://styles/talmoha/cmdc2dqdd02f401s41qsx5s7a';
    const noPlantingZoneStyleUrl = 'mapbox://styles/talmoha/cmdchrvzs02fw01s41z9x91py';
    
    console.log(`Heat map toggle: ${showHeatMap ? 'ON' : 'OFF'}, Tree Equity toggle: ${showTreeEquity ? 'ON' : 'OFF'}, No Planting Zone toggle: ${showPlantingZones ? 'ON' : 'OFF'}`);
    
    // Determine which style to use based on toggle states
    let styleUrl = defaultStyleUrl;
    
    if (showTreeEquity) {
      console.log('Switching to tree equity style');
      styleUrl = treeEquityStyleUrl;
    } else if (showHeatMap) {
      console.log('Switching to heat map style');
      styleUrl = heatMapStyleUrl;
    } else if (showPlantingZones) {
      console.log('Switching to no planting zone style');
      styleUrl = noPlantingZoneStyleUrl;
    }
    
    // Apply the selected style
    map.current.setStyle(styleUrl);
    
    // When the style is loaded, apply the light preset
    map.current.once('style.load', () => {
      console.log('Style loaded, applying light preset');
      applyLightPreset();
    });

    // Check if map is loaded
    if (!map.current.loaded()) {
      // Set up one-time load event handler
      const onLoadHandler = () => {
        // Remove the event listener after it's been called
        map.current?.off('load', onLoadHandler);
      };
      
      map.current.on('load', onLoadHandler);
    }
    
    // Cleanup function
    return () => {
      // Clean up any event listeners if needed
    };
  }, [showHeatMap, showPlantingZones, showTreeEquity]);

  // Function to apply light preset
  const applyLightPreset = () => {
    if (!map.current) return;
    
    // Wait for the style to be loaded before setting the light preset
    const setLightPreset = () => {
      if (map.current && map.current.isStyleLoaded()) {
        console.log(`Setting light preset to: ${lightPreset}`);
        
        // Log the light preset being applied
        console.log(`Applying light preset: ${lightPreset}`);
        
        map.current.setConfigProperty('basemap', 'lightPreset', lightPreset);
      } else {
        // If style isn't loaded yet, wait and try again
        setTimeout(setLightPreset, 100);
      }
    };

    setLightPreset();
  };

  // Handle light preset changes
  useEffect(() => {
    if (!map.current) return;
    applyLightPreset();
  }, [lightPreset]);

  // Fallback UI when map fails to load
  if (mapError) {
    return (
      <Box
        sx={{
          height: '100%',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: '#f5f5f5'
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            textAlign: 'center',
            maxWidth: '80%'
          }}
        >
          <Typography variant="h5" gutterBottom color="error">
            Map Failed to Load
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: 'relative',
        height: '100%',
        width: '100%'
      }}
    >
      <Box
        ref={mapContainer}
        sx={{
          height: '100%',
          width: '100%',
          borderRadius: 1,
          overflow: 'hidden'
        }}
      />
      <MapLegend 
        showHeatMap={showHeatMap}
        showPlantingZones={showPlantingZones}
        showTreeEquity={showTreeEquity}
      />
    </Box>
  );
};

export default Map;
