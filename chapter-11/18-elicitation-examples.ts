// Example 1: Schema-based elicitation for deployment confirmation
const deploymentElicitation = {
  _meta: {
    elicitation: {
      schema: {
        type: "object",
        properties: {
          environment: {
            type: "string",
            enum: ["staging", "production"],
            description: "Target deployment environment"
          },
          confirmDestructive: {
            type: "boolean",
            description: "Confirm this will replace existing data"
          }
        },
        required: ["environment", "confirmDestructive"]
      },
      message: "Please confirm deployment settings before proceeding"
    }
  }
};

// Example 2: URL-mode elicitation for OAuth flows
const oauthElicitation = {
  _meta: {
    elicitation: {
      type: "url",
      url: "https://auth.example.com/oauth/authorize?client_id=...",
      message: "Please complete authentication in your browser"
    }
  }
};

// Example 3: Full approval workflow server handler
// The server asks the user itself and waits for the answer. Never accept "confirmed: true" as a
// tool argument: the model writes the arguments, so it could approve its own deployment.
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "deploy_to_production") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }

  const answer = await server.elicitInput({
    message: "Production deployment requires confirmation",
    requestedSchema: {
      type: "object",
      properties: {
        confirmed: {
          type: "boolean",
          description: "I confirm this deployment to production"
        },
        reason: {
          type: "string",
          description: "Reason for deployment (for audit log)"
        }
      },
      required: ["confirmed", "reason"]
    }
  });

  if (answer.action !== "accept" || answer.content?.confirmed !== true) {
    return {
      content: [{ type: "text", text: "Deployment cancelled: the user did not confirm" }]
    };
  }

  await executeDeployment(String(answer.content.reason));
  return {
    content: [{ type: "text", text: "Deployment completed successfully" }]
  };
});
