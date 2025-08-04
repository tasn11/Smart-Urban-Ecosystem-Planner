import { TreeRecommendationData } from '../types';

/**
 * Get tree recommendations for urban planning
 * 
 * This function simulates an AI response with tree recommendations
 * based on the number of trees. In a production environment, this would
 * call an actual LLM API like OpenAI or AWS Bedrock.
 * 
 * @returns {Promise<TreeRecommendationData>} Tree recommendation data
 */
export async function getTreeRecommendation(): Promise<TreeRecommendationData> {
  console.log("Generating tree recommendations...");
  
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return mock data that would typically come from an LLM
  return {
    co2_kg_per_year: 7275,
    energy_savings_kwh: {
      cooling: 1125,
      heating: 750
    },
    species: [
      {
        name: "Red Maple",
        reason: "Native to the region, excellent carbon sequestration, and good shade for cooling"
      },
      {
        name: "Bur Oak",
        reason: "Long-lived native species with high carbon storage capacity"
      },
      {
        name: "Eastern White Pine",
        reason: "Fast-growing conifer that provides year-round benefits"
      }
    ]
  };
}
