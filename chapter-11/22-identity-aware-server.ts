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

// Named queries only. The agent picks a query and supplies values; it never supplies SQL.
// Free-form SQL would let a "database:read" user, or text that tricked the model, change or delete data.
const QUERIES: Record<string, { sql: string; params: string[] }> = {
  orders_by_customer: {
    sql: "SELECT id, status, total FROM orders WHERE customer_id = $1 ORDER BY created_at DESC LIMIT 100",
    params: ["customerId"]
  },
  order_by_id: {
    sql: "SELECT id, status, total FROM orders WHERE id = $1",
    params: ["orderId"]
  }
};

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

    const { queryName, values = {} } = request.params.arguments ?? {};
    if (!Object.hasOwn(QUERIES, queryName)) {
      throw new Error("Unknown query");
    }
    const query = QUERIES[queryName];
    const params = query.params.map((name) => {
      if (typeof values[name] !== "string") {
        throw new Error(`Missing value: ${name}`);
      }
      return values[name];
    });

    // Execute with user's identity, as bound parameters
    const result = await executeWithIdentity(user, async (db) => {
      return db.query(query.sql, params);
    });

    // Log the action with full identity chain
    await auditLog({
      action: "database_query",
      subject: user.userId,
      actor: "claude-agent",
      sessionId: user.sessionId,
      query: queryName,
      timestamp: new Date()
    });

    return { content: [{ type: "text", text: JSON.stringify(result) }] };
  }
});

async function executeWithIdentity<T>(
  user: UserContext,
  action: (db: DatabaseClient) => Promise<T>
): Promise<T> {
  // Create connection with user's identity. Give it a read-only database role, so the
  // database enforces "database:read" even if this server has a bug.
  const db = await connectWithUserContext(user.userId);

  try {
    return await action(db);
  } finally {
    await db.close();
  }
}
