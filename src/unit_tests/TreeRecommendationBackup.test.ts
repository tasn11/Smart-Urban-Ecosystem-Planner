import { getTreeRecommendation } from '../backend_calls/TreeRecommendationBackup';
import { TreeRecommendationData } from '../types';

describe('TreeRecommendationBackup', () => {
  it('should return tree recommendation data', async () => {
    // Call the function
    const result: TreeRecommendationData = await getTreeRecommendation();
    
    // Verify the structure of the result
    expect(result).toHaveProperty('co2_kg_per_year');
    expect(result).toHaveProperty('energy_savings_kwh');
    expect(result).toHaveProperty('species');
    
    // Verify the values
    expect(result.co2_kg_per_year).toBe(7275);
    expect(result.energy_savings_kwh).toEqual({
      cooling: 1125,
      heating: 750
    });
    
    // Verify the species array
    expect(Array.isArray(result.species)).toBe(true);
    expect(result.species.length).toBe(3);
    
    // Verify the first species
    expect(result.species[0]).toEqual({
      name: 'Red Maple',
      reason: 'Native to the region, excellent carbon sequestration, and good shade for cooling'
    });
    
    // Verify the second species
    expect(result.species[1]).toEqual({
      name: 'Bur Oak',
      reason: 'Long-lived native species with high carbon storage capacity'
    });
    
    // Verify the third species
    expect(result.species[2]).toEqual({
      name: 'Eastern White Pine',
      reason: 'Fast-growing conifer that provides year-round benefits'
    });
  });
});
