import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const INTERNAL_API_URL = process.env.INTERNAL_API_URL;
const API_KEY = process.env.INTERNAL_API_KEY;

const server = new Server(
  { name: "internal-users", version: "1.0.0" },
  { capabilities: { tools: {}, resources: {} } }
);

// Define tools
server.setRequestHandler("tools/list", async () => ({
  tools: [
    {
      name: "lookup_user",
      description: "Look up a user by email or ID",
      inputSchema: {
        type: "object",
        properties: {
          email: { type: "string", description: "User email" },
          userId: { type: "string", description: "User ID" },
        },
      },
    },
    {
      name: "list_recent_users",
      description: "List users created in the last N days",
      inputSchema: {
        type: "object",
        properties: {
          days: { type: "number", default: 7 },
          limit: { type: "number", default: 20 },
        },
      },
    },
  ],
}));

// Handle tool calls
server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "lookup_user") {
    const response = await fetch(`${INTERNAL_API_URL}/users/lookup`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: args.email,
        userId: args.userId,
      }),
    });

    const user = await response.json();

    // Sanitize sensitive fields before returning
    delete user.passwordHash;
    delete user.internalNotes;

    return {
      content: [{ type: "text", text: JSON.stringify(user, null, 2) }],
    };
  }

  // ... handle other tools
});

const transport = new StdioServerTransport();
await server.connect(transport);
