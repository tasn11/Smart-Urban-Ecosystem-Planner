import { EnvironmentalOutcome, MapLocation, PlantingZone } from '../types';

// Default map location (Toronto)
export const defaultLocation: MapLocation = {
  lat: 43.6532,
  lng: -79.3832,
  zoom: 12
};

// Mock environmental outcomes
export const calculateEnvironmentalOutcomes = (treeCount: number): EnvironmentalOutcome[] => {
  return [
    {
      id: 'co2',
      name: 'CO₂ Reduced',
      value: Math.round(treeCount * 21.77), // kg per year per tree
      unit: 'kg/year',
      icon: 'co2'
    },
    {
      id: 'temperature',
      name: 'Temperature Impact',
      value: parseFloat((treeCount * 0.005).toFixed(2)), // degrees Celsius reduction
      unit: '°C reduction',
      icon: 'temperature'
    },
    {
      id: 'air',
      name: 'Air Quality Improvement',
      value: parseFloat((treeCount * 0.12).toFixed(1)), // percentage improvement
      unit: '%',
      icon: 'air'
    },
    {
      id: 'energy',
      name: 'Energy Savings',
      value: Math.round(treeCount * 35.6), // kWh per year
      unit: 'kWh/year',
      icon: 'energy'
    }
  ];
};

// Mock planting zones
export const mockPlantingZones: PlantingZone[] = [
  {
    id: 'zone1',
    coordinates: [
      [-79.3832, 43.6532],
      [-79.3732, 43.6532],
      [-79.3732, 43.6632],
      [-79.3832, 43.6632],
      [-79.3832, 43.6532]
    ]
  },
  {
    id: 'zone2',
    coordinates: [
      [-79.3932, 43.6432],
      [-79.3832, 43.6432],
      [-79.3832, 43.6532],
      [-79.3932, 43.6532],
      [-79.3932, 43.6432]
    ]
  }
];

// Mock tree data for heat map
export const generateHeatMapData = () => {
  const points = [];
  // Generate 100 random points around Toronto
  for (let i = 0; i < 100; i++) {
    points.push({
      lat: defaultLocation.lat + (Math.random() - 0.5) * 0.1,
      lng: defaultLocation.lng + (Math.random() - 0.5) * 0.1,
      intensity: Math.random()
    });
  }
  return points;
};
