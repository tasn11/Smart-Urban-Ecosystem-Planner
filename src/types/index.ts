export interface TreeSpecies {
  name: string;
  reason: string;
}

export interface EnergySavings {
  cooling: number;
  heating: number;
}

export interface TreeRecommendationData {
  co2_kg_per_year: number;
  energy_savings_kwh: EnergySavings;
  species: TreeSpecies[];
}

export interface EnvironmentalOutcome {
  id: string;
  name: string;
  value: number;
  unit: string;
  icon: string;
}

export interface TreeData {
  count: number;
  budget: number;
  timeline: number; // in months
}

export interface SelectedArea {
  coordinates: [number, number][];
  area?: number; // in square meters
}

export interface MapLocation {
  lat: number;
  lng: number;
  zoom: number;
}

export interface PlantingZone {
  id: string;
  coordinates: [number, number][];
  treeCount?: number;
}

export type LightPreset = 'dawn' | 'day' | 'dusk' | 'night';
