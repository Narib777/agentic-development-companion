import { Server } from "@modelcontextprotocol/sdk/server/index.js";

// Example: Declaring output schema for a repository analysis tool
server.setRequestHandler("tools/list", async () => {
  return {
    tools: [{
      name: "analyze_repository",
      description: "Analyze a repository's structure and dependencies",
      inputSchema: {
        type: "object",
        properties: {
          repoPath: { type: "string" }
        },
        required: ["repoPath"]
      },
      // NEW: Declare the output structure
      outputSchema: {
        type: "object",
        properties: {
          language: { type: "string" },
          framework: { type: "string" },
          dependencies: {
            type: "array",
            items: { type: "string" }
          },
          entryPoints: {
            type: "array",
            items: { type: "string" }
          },
          testCoverage: { type: "number" }
        },
        required: ["language", "dependencies"]
      }
    }]
  };
});
