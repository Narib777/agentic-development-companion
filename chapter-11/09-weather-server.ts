import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// Create the server
const server = new Server(
  {
    name: "weather-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define available tools
server.setRequestHandler("tools/list", async () => {
  return {
    tools: [
      {
        name: "get_weather",
        description: "Get current weather for a city",
        inputSchema: {
          type: "object",
          properties: {
            city: {
              type: "string",
              description: "City name (e.g., 'San Francisco')",
            },
          },
          required: ["city"],
        },
      },
      {
        name: "get_forecast",
        description: "Get 5-day weather forecast for a city",
        inputSchema: {
          type: "object",
          properties: {
            city: {
              type: "string",
              description: "City name",
            },
            days: {
              type: "number",
              description: "Number of days (1-5)",
              default: 3,
            },
          },
          required: ["city"],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "get_weather") {
    // In a real server, call an actual weather API
    const weather = await fetchWeatherFromAPI(args.city);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(weather, null, 2),
        },
      ],
    };
  }

  if (name === "get_forecast") {
    const forecast = await fetchForecastFromAPI(args.city, args.days || 3);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(forecast, null, 2),
        },
      ],
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

// Mock weather function (replace with real API call)
async function fetchWeatherFromAPI(city: string) {
  // This is where you'd call OpenWeatherMap, WeatherAPI, etc.
  return {
    city,
    temperature: 72,
    conditions: "Partly cloudy",
    humidity: 45,
    timestamp: new Date().toISOString(),
  };
}

async function fetchForecastFromAPI(city: string, days: number) {
  // This is where you'd call a forecast API
  return {
    city,
    days,
    forecast: Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      high: 70 + Math.floor(Math.random() * 10),
      low: 55 + Math.floor(Math.random() * 10),
      conditions: ["Sunny", "Cloudy", "Rainy"][Math.floor(Math.random() * 3)],
    })),
  };
}

// Start the server
const transport = new StdioServerTransport();
await server.connect(transport);
