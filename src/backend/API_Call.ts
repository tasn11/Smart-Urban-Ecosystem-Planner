export const predictCO2 = async (treeCount: number, coordinates: [number, number][]) => {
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
  console.log("Called API, returned prediction:", result.prediction);
  return result.prediction;
};
