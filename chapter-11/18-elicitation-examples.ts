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
server.setRequestHandler("tools/call", async (request) => {
  if (request.params.name === "deploy_to_production") {
    // First call: request confirmation
    if (!request.params.arguments?.confirmed) {
      return {
        _meta: {
          elicitation: {
            schema: {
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
            },
            message: "Production deployment requires confirmation"
          }
        },
        content: [{
          type: "text",
          text: "Awaiting deployment confirmation..."
        }]
      };
    }

    // Second call: execute with confirmation
    if (request.params.arguments.confirmed) {
      await executeDeployment(request.params.arguments.reason);
      return {
        content: [{
          type: "text",
          text: "Deployment completed successfully"
        }]
      };
    }
  }
});
