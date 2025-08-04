import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxDraw from '@mapbox/mapbox-gl-draw';
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css';
import { Box, Typography, Paper, Snackbar, Alert } from '@mui/material';
import { MapLocation, LightPreset, SelectedArea } from '../types';
import MapLegend from './MapLegend';

mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_ACCESS_TOKEN || 'pk.eyJ1IjoidGFsbW9oYSIsImEiOiJjbWRhbzZvMnYwbGMwMm1wemhrczBsMjFoIn0.OkZluudSkDAwhvMtNaKmgg';

interface MapProps {
  showHeatMap: boolean;
  showPlantingZones: boolean;
  showTreeEquity?: boolean;
  lightPreset?: LightPreset;
  isDrawingMode?: boolean;
  onAreaSelected?: (area: SelectedArea) => void;
}

const Map: React.FC<MapProps> = ({ 
  showHeatMap, 
  showPlantingZones, 
  showTreeEquity = false,
  lightPreset = 'day',
  isDrawingMode = false,
  onAreaSelected = () => {}
}) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const draw = useRef<MapboxDraw | null>(null);
  const [location] = useState<MapLocation>({
    lat: 43.6532, // Toronto latitude
    lng: -79.3832, // Toronto longitude
    zoom: 12
  });
  const [mapError, setMapError] = useState<boolean>(false);
  const [notification, setNotification] = useState<{show: boolean, message: string, severity: 'success' | 'info' | 'warning' | 'error'}>({
    show: false,
    message: '',
    severity: 'info'
  });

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
        
        // Initialize the drawing control without visible buttons
        draw.current = new MapboxDraw({
          displayControlsDefault: false,
          controls: {
            polygon: false,
            trash: false
          },
          defaultMode: 'simple_select'
        });
        
        // Add the draw control to the map
        map.current.addControl(draw.current, 'top-left');
        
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
  
  // Keep track of the selected feature ID
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(null);
  
  // Track if a polygon was successfully drawn
  const [polygonDrawn, setPolygonDrawn] = useState<boolean>(false);
  
  // Handle drawing mode changes
  useEffect(() => {
    if (!map.current || !draw.current) return;
    
    // Enable/disable drawing mode
    if (isDrawingMode) {
      // Reset the polygonDrawn flag when entering drawing mode
      setPolygonDrawn(false);
      
      // Show notification
      setNotification({
        show: true,
        message: 'Draw a polygon on the map to select your planting area',
        severity: 'info'
      });
      
      // Set the draw mode to draw_polygon
      draw.current.changeMode('draw_polygon');
      
      // Add event listeners for drawing events
      map.current.on('draw.create', handleDrawCreate);
      map.current.on('draw.update', handleDrawCreate);
      
      // If there's a previously selected feature, delete it before starting a new one
      if (selectedFeatureId) {
        draw.current.delete(selectedFeatureId);
        setSelectedFeatureId(null);
      }
    } else {
      // When exiting drawing mode
      
      // Only delete features if the user explicitly canceled (didn't complete a polygon)
      if (!polygonDrawn && draw.current.getAll().features.length > 0) {
        draw.current.deleteAll();
        setSelectedFeatureId(null);
      }
      
      // Switch to simple_select mode
      draw.current.changeMode('simple_select');
      
      // Remove event listeners
      map.current.off('draw.create', handleDrawCreate);
      map.current.off('draw.update', handleDrawCreate);
      
      // Reset the polygonDrawn flag
      setPolygonDrawn(false);
    }
    
    return () => {
      if (map.current) {
        map.current.off('draw.create', handleDrawCreate);
        map.current.off('draw.update', handleDrawCreate);
      }
    };
  }, [isDrawingMode, selectedFeatureId]);
  
  // Handle draw creation/update
  const handleDrawCreate = (e: { features: GeoJSON.Feature[] }) => {
    if (e.features && e.features.length > 0) {
      const feature = e.features[0];
      
      if (feature.geometry.type === 'Polygon') {
        // Store the feature ID for later reference
        setSelectedFeatureId(feature.id as string);
        
        // Extract coordinates and ensure they are [number, number][] type
        const rawCoordinates = feature.geometry.coordinates[0];
        const coordinates: [number, number][] = rawCoordinates.map(coord => 
          [coord[0] as number, coord[1] as number]
        );
        
        // Calculate area (approximate)
        const area = calculatePolygonArea(coordinates);
        
        // Create selected area object
        const selectedArea: SelectedArea = {
          coordinates: coordinates,
          area: area
        };
        
        // Set the polygonDrawn flag to true to indicate a successful polygon creation
        setPolygonDrawn(true);
        
        // Call the callback with the selected area
        onAreaSelected(selectedArea);
        
        // Show success notification
        setNotification({
          show: true,
          message: `Area selected: ${area.toFixed(2)} m²`,
          severity: 'success'
        });
      }
    }
  };
  
  // Calculate polygon area (approximate)
  const calculatePolygonArea = (coordinates: [number, number][]) => {
    // Simple approximation for small areas
    // For more accurate calculations, you would use a proper geospatial library
    let area = 0;
    
    if (coordinates.length < 3) {
      return area;
    }
    
    // Convert to meters (very approximate)
    const toMeters = (lat: number, lng: number) => {
      const earthRadius = 6371000; // meters
      const x = lng * Math.PI / 180 * Math.cos(lat * Math.PI / 180) * earthRadius;
      const y = lat * Math.PI / 180 * earthRadius;
      return [x, y];
    };
    
    const points = coordinates.map(coord => toMeters(coord[1], coord[0]));
    
    for (let i = 0; i < points.length - 1; i++) {
      area += points[i][0] * points[i+1][1] - points[i+1][0] * points[i][1];
    }
    
    return Math.abs(area / 2);
  };
  
  // Handle notification close
  const handleNotificationClose = () => {
    setNotification({...notification, show: false});
  };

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
      
      {/* Notification for drawing mode */}
      <Snackbar 
        open={notification.show} 
        autoHideDuration={6000} 
        onClose={handleNotificationClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleNotificationClose} 
          severity={notification.severity} 
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Map;
