import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

interface UserContext {
  userId: string;
  sessionId: string;
  permissions: string[];
  expiresAt: Date;
}

const server = new Server(
  { name: "identity-aware-server", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// Middleware to extract and validate user context
function getUserContext(request: any): UserContext {
  const token = request.params._meta?.authToken;
  if (!token) {
    throw new Error("Authentication required");
  }

  // Validate token and extract user context
  const context = validateAndDecodeToken(token);

  // Check expiration
  if (new Date() > context.expiresAt) {
    throw new Error("Session expired");
  }

  return context;
}

server.setRequestHandler("tools/call", async (request) => {
  const user = getUserContext(request);

  if (request.params.name === "query_database") {
    // Check user has permission
    if (!user.permissions.includes("database:read")) {
      throw new Error("Insufficient permissions");
    }

    // Execute with user's identity for audit
    const result = await executeWithIdentity(user, async (db) => {
      return db.query(request.params.arguments.sql);
    });

    // Log the action with full identity chain
    await auditLog({
      action: "database_query",
      subject: user.userId,
      actor: "claude-agent",
      sessionId: user.sessionId,
      query: request.params.arguments.sql,
      timestamp: new Date()
    });

    return { content: [{ type: "text", text: JSON.stringify(result) }] };
  }
});

async function executeWithIdentity<T>(
  user: UserContext,
  action: (db: DatabaseClient) => Promise<T>
): Promise<T> {
  // Create connection with user's identity
  const db = await connectWithUserContext(user.userId);

  try {
    return await action(db);
  } finally {
    await db.close();
  }
}
