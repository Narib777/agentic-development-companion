import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new Server(
  { name: "time-server", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler("tools/list", async () => ({
  tools: [{
    name: "get_time",
    description: "Get the current time",
    inputSchema: {
      type: "object",
      properties: {
        timezone: { type: "string", description: "Timezone (e.g., 'America/New_York')" }
      }
    }
  }]
}));

server.setRequestHandler("tools/call", async (request) => {
  if (request.params.name === "get_time") {
    const tz = request.params.arguments?.timezone || "UTC";
    const time = new Date().toLocaleString("en-US", { timeZone: tz });
    return { content: [{ type: "text", text: `Current time in ${tz}: ${time}` }] };
  }
  throw new Error("Unknown tool");
});

const transport = new StdioServerTransport();
await server.connect(transport);
