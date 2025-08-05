import { TreeRecommendationData } from "../types";

export async function getTreeRecommendation(): Promise<TreeRecommendationData> {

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
