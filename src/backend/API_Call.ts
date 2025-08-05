export const predictEnvironmentalOutcomes = async (treeCount: number, coordinates: [number, number][]) => {
  const response = await fetch("https://ci4g0v4evb.execute-api.us-west-2.amazonaws.com/prod/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      trees: treeCount,
      coordinates: coordinates
    })
  });

  const result = await response.json();
  console.log("Lambda result", result);

    // The bedrock_prediction.body is a stringified JSON inside a JSON string
  let bedrockData = null;
  if (result.bedrock_prediction && result.bedrock_prediction.body) {
    try {
      bedrockData = JSON.parse(result.bedrock_prediction.body);
    } catch (err) {
      console.error("Failed to parse bedrock_prediction.body", err);
    }
  }
  
  console.log("Called API, returned co2 prediction:", result.co2_model_prediction);
  console.log("Bedrock prediction:", bedrockData);
  return result;
};
