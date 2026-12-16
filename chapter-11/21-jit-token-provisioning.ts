async function withJITToken(operation: string, action: () => Promise<any>) {
  // 1. Request short-lived token for specific operation
  const token = await requestJITToken({
    operation,
    subject: currentUser.id,
    actor: "claude-agent",
    ttl: 60, // 60 seconds
    permissions: minimalPermissionsFor(operation)
  });

  try {
    // 2. Perform action with JIT token
    return await withToken(token, action);
  } finally {
    // 3. Immediately revoke token
    await revokeToken(token.id);
  }
}

// Usage in MCP server
server.setRequestHandler("tools/call", async (request) => {
  if (request.params.name === "delete_user_data") {
    return withJITToken("delete_user_data", async () => {
      // Token exists only for this operation
      return await performDeletion(request.params.arguments);
    });
  }
});
