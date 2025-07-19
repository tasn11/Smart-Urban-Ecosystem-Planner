import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Box, Typography, Paper } from '@mui/material';
import { MapLocation, PlantingZone } from '../types';
import { defaultLocation, mockPlantingZones, generateHeatMapData } from '../data/mockData';

// You would normally store this in an environment variable
// For this demo, we're hardcoding it (you should replace with your own token)
mapboxgl.accessToken = 'pk.eyJ1IjoidGFsbW9oYSIsImEiOiJjbWRhbzZvMnYwbGMwMm1wemhrczBsMjFoIn0.OkZluudSkDAwhvMtNaKmgg';

interface MapProps {
  showHeatMap: boolean;
  showPlantingZones: boolean;
}

const Map: React.FC<MapProps> = ({ showHeatMap, showPlantingZones }) => {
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
          style: 'mapbox://styles/mapbox/streets-v12',
          center: [location.lng, location.lat],
          zoom: location.zoom
        });

        // Add navigation controls
        map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
        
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

    // Function to setup heat map
    const setupHeatMap = () => {
      if (!map.current?.getSource('heat')) {
        try {
          const heatMapData = generateHeatMapData();
          
          map.current?.addSource('heat', {
            'type': 'geojson',
            'data': {
              'type': 'FeatureCollection',
              'features': heatMapData.map(point => ({
                'type': 'Feature',
                'properties': {
                  'intensity': point.intensity
                },
                'geometry': {
                  'type': 'Point',
                  'coordinates': [point.lng, point.lat]
                }
              }))
            }
          });

          // Add heat map layer
          map.current?.addLayer({
            'id': 'heat-layer',
            'type': 'heatmap',
            'source': 'heat',
            'paint': {
              'heatmap-weight': ['get', 'intensity'],
              'heatmap-intensity': 1,
              'heatmap-color': [
                'interpolate',
                ['linear'],
                ['heatmap-density'],
                0, 'rgba(0, 255, 0, 0)',
                0.2, 'rgba(0, 255, 0, 0.2)',
                0.4, 'rgba(0, 255, 0, 0.4)',
                0.6, 'rgba(0, 255, 0, 0.6)',
                0.8, 'rgba(0, 255, 0, 0.8)',
                1, 'rgba(0, 255, 0, 1)'
              ],
              'heatmap-radius': 20,
              'heatmap-opacity': 0.7
            }
          });
          
          console.log('Heat map layer added successfully');
        } catch (error) {
          console.error('Error adding heat map layer:', error);
        }
      }

      // Toggle heat map visibility
      if (map.current?.getLayer('heat-layer')) {
        map.current.setLayoutProperty(
          'heat-layer',
          'visibility',
          showHeatMap ? 'visible' : 'none'
        );
      }
    };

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
      setupHeatMap();
      setupPlantingZones();
    } else {
      // Set up one-time load event handler
      const onLoadHandler = () => {
        setupHeatMap();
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
  }, [showHeatMap, showPlantingZones]);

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
          <Typography variant="body1">
            The map could not be loaded. This could be due to:
          </Typography>
          <ul style={{ textAlign: 'left' }}>
            <li>An invalid or restricted Mapbox token</li>
            <li>Network connectivity issues</li>
            <li>CORS policy restrictions</li>
            <li>Mapbox service disruption</li>
          </ul>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Check the browser console for more detailed error messages.
          </Typography>
          <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
            Note: The rest of the application functionality is still available.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <button 
              onClick={() => setMapError(false)} 
              style={{ padding: '8px 16px', cursor: 'pointer' }}
            >
              Retry Loading Map
            </button>
          </Box>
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
