# Chapter 11: MCP Integration and Extended Capabilities

Companion code for Chapter 11 of *Agentic Development: The Complete Guide to AI-Assisted Coding with Claude, Cursor, and Beyond* (Second Edition).

## Configuration Files

These JSON files show how to configure various MCP servers in your `~/.claude/settings.json` or project-level `.mcp.json`. Merge the `mcpServers` entry into your existing file; do not replace the file.

| File | Description |
|------|-------------|
| `01-browser-mcp-config.json` | Basic Puppeteer browser automation server |
| `02-browser-mcp-with-env.json` | Browser server with environment variable credentials |
| `03-github-mcp-config.json` | GitHub repository operations server |
| `04-postgres-mcp-config.json` | PostgreSQL database server |
| `05-postgres-readonly-config.json` | PostgreSQL server; make it read-only with a read-only database user |
| `06-multi-server-config.json` | Combined browser, GitHub, PostgreSQL, and filesystem servers |
| `07-capability-declaration.json` | Example MCP capability declaration structure |
| `08-filesystem-readonly-config.json` | Filesystem server scoped to a specific directory |
| `13-slack-mcp-config.json` | Slack team communication server |
| `14-jira-mcp-config.json` | Jira project management server |
| `20-oauth-delegated-config.json` | GitHub server with OAuth 2.0 token exchange |
| `24-lifecycle-orchestration-config.json` | Multi-server config for development lifecycle automation |

### Package status (checked on npm, December 2026)

- `@modelcontextprotocol/server-filesystem` is maintained, and its `--read-only` flag works in version 2.5.0, which the read-only example names because older versions may ignore the flag.
- `@anthropic-ai/mcp-server-github`, `@anthropic-ai/mcp-server-postgres`, `@anthropic-ai/mcp-server-slack` and `@anthropic-ai/mcp-server-puppeteer`: This package name doesn't install any more. Use the vendor's current official server, and check it before you run it.
- There is no confirmed package for Jira: `@anthropic-ai/mcp-server-jira` in `14-jira-mcp-config.json` does not exist on npm. Replace it with a server you have checked, or write your own (see `15-custom-jira-server.ts`).

## Custom MCP Servers (TypeScript/JavaScript)

Complete server implementations you can use as starting points for your own MCP servers.

| File | Description |
|------|-------------|
| `09-weather-server.ts` | Simple weather API server demonstrating core MCP server patterns |
| `10-internal-api-server.ts` | Internal user management API with credential sanitization |
| `11-time-server.js` | Minimal time server (Try It Now exercise) |
| `12-enhanced-slack-server.ts` | Custom Slack server with deployment notifications, incident threads, and channel summaries |
| `15-custom-jira-server.ts` | Custom Jira server with bug creation from errors, release notes generation, and related ticket search |
| `16-orchestration-server.ts` | Multi-service workflow orchestrator combining GitHub, Jira, and Slack |
| `17-task-enabled-server.ts` | Server demonstrating async MCP Tasks for long-running operations |
| `18-elicitation-examples.ts` | Server-initiated user interaction patterns (schema-based and URL-mode) |
| `19-structured-output-server.ts` | Tool with JSON Schema output declaration for reliable chaining |
| `21-jit-token-provisioning.ts` | Just-in-time token creation and revocation for sensitive operations |
| `22-identity-aware-server.ts` | Full identity delegation with user context, permissions, and audit logging |

## Security and Operations

| File | Description |
|------|-------------|
| `23-vetting-workflow.sh` | Shell script for security vetting third-party MCP servers |

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- Claude Code CLI or compatible MCP client

### Running a Custom Server

1. Install dependencies:
   ```bash
   npm init -y
   npm install @modelcontextprotocol/sdk
   ```

2. For TypeScript servers, compile first:
   ```bash
   npx tsc src/index.ts --outDir dist --module esnext --moduleResolution node
   ```

3. Register in your MCP settings:
   ```json
   {
     "mcpServers": {
       "my-server": {
         "command": "node",
         "args": ["./dist/index.js"]
       }
     }
   }
   ```

### Using Pre-Built Servers

Most pre-built servers install via npx (no separate installation needed):

```bash
# Replace NAME and VENDOR_COMMAND with the values from the vendor's documentation
claude mcp add NAME -- VENDOR_COMMAND
```

## Security Notes

- Never hardcode API keys or tokens in configuration files
- Use `${VARIABLE_NAME}` syntax to reference environment variables
- Start with read-only access and add write permissions only when needed
- Review third-party server source code before installing (see `23-vetting-workflow.sh`)
- For production, implement identity delegation patterns from `22-identity-aware-server.ts`

## Related Resources

- [MCP Specification](https://spec.modelcontextprotocol.io)
- [MCP Registry](https://registry.modelcontextprotocol.io)
- [MCP SDK on npm](https://www.npmjs.com/package/@modelcontextprotocol/sdk)
- [Anthropic MCP Servers](https://github.com/modelcontextprotocol/servers)
