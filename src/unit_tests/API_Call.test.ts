import { predictEnvironmentalOutcomes } from '../backend_calls/API_Call';

// Mock the fetch function
global.fetch = jest.fn() as jest.Mock;

describe('API_Call', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    
    // Mock console methods to prevent test output pollution
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('should call the API with correct parameters', async () => {
    // Mock successful response
    const mockResponse = {
      co2_model_prediction: 100,
      bedrock_prediction: {
        body: JSON.stringify({ key: 'value' })
      }
    };

    // Setup the fetch mock
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: jest.fn().mockResolvedValueOnce(mockResponse)
    });

    // Test data
    const treeCount = 10;
    const coordinates: [number, number][] = [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]];

    // Call the function
    const result = await predictEnvironmentalOutcomes(treeCount, coordinates);

    // Verify fetch was called with correct parameters
    expect(global.fetch).toHaveBeenCalledWith(
      'https://ci4g0v4evb.execute-api.us-west-2.amazonaws.com/prod/predict',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          trees: treeCount,
          coordinates: coordinates
        })
      }
    );

    // Verify the result
    expect(result).toEqual(mockResponse);
  });

  it('should handle API errors gracefully', async () => {
    // Mock failed response
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'));

    // Test data
    const treeCount = 10;
    const coordinates: [number, number][] = [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]];

    // Call the function and expect it to throw
    await expect(predictEnvironmentalOutcomes(treeCount, coordinates)).rejects.toThrow('API Error');
  });

  it('should handle invalid bedrock_prediction.body JSON', async () => {
    // Mock response with invalid JSON in bedrock_prediction.body
    const mockResponse = {
      co2_model_prediction: 100,
      bedrock_prediction: {
        body: '{invalid json}'
      }
    };

    // Setup the fetch mock
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: jest.fn().mockResolvedValueOnce(mockResponse)
    });

    // Test data
    const treeCount = 10;
    const coordinates: [number, number][] = [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]];

    // Call the function
    const result = await predictEnvironmentalOutcomes(treeCount, coordinates);

    // Verify the result (bedrockData should be null due to parse error)
    expect(result).toEqual(mockResponse);
    expect(console.error).toHaveBeenCalledWith(
      'Failed to parse bedrock_prediction.body',
      expect.any(Error)
    );
  });
});
