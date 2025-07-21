import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Box, Typography, Paper } from '@mui/material';
import { MapLocation, PlantingZone } from '../types';
import { defaultLocation, mockPlantingZones } from '../data/mockData';

// You would normally store this in an environment variable
// For this demo, we're hardcoding it (you should replace with your own token)
mapboxgl.accessToken = 'pk.eyJ1IjoidGFsbW9oYSIsImEiOiJjbWRhbzZvMnYwbGMwMm1wemhrczBsMjFoIn0.OkZluudSkDAwhvMtNaKmgg';

interface MapProps {
  showHeatMap: boolean;
  showPlantingZones: boolean;
  showTreeEquity?: boolean;
}

const Map: React.FC<MapProps> = ({ showHeatMap, showPlantingZones, showTreeEquity = false }) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [location] = useState<MapLocation>(defaultLocation);
  const [mapError, setMapError] = useState<boolean>(false);

  // Initialize map
  useEffect(() => {
    if (map.current) return; // Initialize map only once
    
    if (mapContainer.current) {
      try {
        console.log('Initializing map with token:', mapboxgl.accessToken);
        
        map.current = new mapboxgl.Map({
          container: mapContainer.current,
          style: 'mapbox://styles/talmoha/cmdasmyyk002901rv2kcz4koj',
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
    
    console.log(`Heat map toggle: ${showHeatMap ? 'ON' : 'OFF'}, Tree Equity toggle: ${showTreeEquity ? 'ON' : 'OFF'}`);
    
    // Determine which style to use based on toggle states
    let styleUrl = defaultStyleUrl;
    
    if (showTreeEquity) {
      console.log('Switching to tree equity style');
      styleUrl = treeEquityStyleUrl;
    } else if (showHeatMap) {
      console.log('Switching to heat map style');
      styleUrl = heatMapStyleUrl;
    }
    
    // Apply the selected style
    map.current.setStyle(styleUrl);
    
    // When the style is loaded, set up the planting zones again
    map.current.once('style.load', () => {
      console.log('Style loaded, setting up planting zones');
      setupPlantingZones();
    });

    // Note: We're now using a dedicated map style for the heat map instead of adding a heat layer

    // Function to setup planting zones
    const setupPlantingZones = () => {
      if (!map.current?.getSource('planting-zones')) {
        try {
          map.current?.addSource('planting-zones', {
            'type': 'geojson',
            'data': {
              'type': 'FeatureCollection',
              'features': mockPlantingZones.map((zone: PlantingZone) => ({
                'type': 'Feature',
                'properties': {
                  'id': zone.id
                },
                'geometry': {
                  'type': 'Polygon',
                  'coordinates': [zone.coordinates]
                }
              }))
            }
          });

          // Add planting zones layer
          map.current?.addLayer({
            'id': 'planting-zones-layer',
            'type': 'fill',
            'source': 'planting-zones',
            'paint': {
              'fill-color': '#0080ff',
              'fill-opacity': 0.5,
              'fill-outline-color': '#000'
            }
          });

          // Add planting zones outline layer
          map.current?.addLayer({
            'id': 'planting-zones-outline',
            'type': 'line',
            'source': 'planting-zones',
            'paint': {
              'line-color': '#000',
              'line-width': 2
            }
          });
          
          console.log('Planting zones layers added successfully');
        } catch (error) {
          console.error('Error adding planting zones layers:', error);
        }
      }

      // Toggle planting zones visibility
      if (map.current?.getLayer('planting-zones-layer')) {
        map.current.setLayoutProperty(
          'planting-zones-layer',
          'visibility',
          showPlantingZones ? 'visible' : 'none'
        );
        map.current.setLayoutProperty(
          'planting-zones-outline',
          'visibility',
          showPlantingZones ? 'visible' : 'none'
        );
      }
    };

    // Check if map is loaded
    if (map.current.loaded()) {
      setupPlantingZones();
    } else {
      // Set up one-time load event handler
      const onLoadHandler = () => {
        setupPlantingZones();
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
      ref={mapContainer}
      sx={{
        height: '100%',
        width: '100%',
        borderRadius: 1,
        overflow: 'hidden'
      }}
    />
  );
};

export default Map;
