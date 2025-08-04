// Express route handler using Bedrock with AWS SDK
import express, { Request, Response } from 'express';
import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';

const router = express.Router();

const client = new BedrockRuntimeClient({
  region: 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

router.post('/estimate-environmental-impact', async (req: Request, res: Response) => {
  const { lat, lon, area, treeCount } = req.body;

  const prompt = `
Given the following input of coordinates in Toronto, area, and number of trees, estimate the following:
- Recommend the top 3 tree species to maximize CO₂ sequestration and energy savings in this region. Justify recommendations in 1 sentence.
- Estimate the CO₂ kg/year each recommended species could save if trees were planted.
- Estimate the kWh/year cooling savings.
- Estimate the kWh/year heating savings.
- Estimate the Temperature Reduction in degrees celsius.

Input:
- Latitude: ${lat}
- Longitude: ${lon}
- Area: ${area} m²
- Number of Trees: ${treeCount}

Respond in JSON format as:
{
  "recommendations": [
    {
      "species": "Norway Maple",
      "justification": "...",
      "estimated_co2_kg_year": 1250,
      "cooling_savings_kwh_year": 430,
      "heating_savings_kwh_year": 280,
      "temp_reduction_celsius": 1.8
    }
  ]
}
  `.trim();

  const command = new InvokeModelCommand({
    modelId: 'anthropic.claude-3-sonnet-20240229-v1:0',
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify({
      anthropic_version: 'bedrock-2023-05-31',
      temperature: 0.3,
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  try {
    const response = await client.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const text = responseBody.content?.[0]?.text || '{}';
    const json = JSON.parse(text);
    res.json(json);
  } catch (error) {
    console.error('Bedrock error:', error);
    res.status(500).json({ error: 'Failed to get recommendation' });
  }
});

export default router;
