import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const JIRA_HOST = process.env.JIRA_HOST;
const JIRA_AUTH = Buffer.from(
  `${process.env.JIRA_EMAIL}:${process.env.JIRA_API_TOKEN}`
).toString("base64");

async function jiraRequest(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${JIRA_HOST}/rest/api/3${endpoint}`, {
    ...options,
    headers: {
      "Authorization": `Basic ${JIRA_AUTH}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  return response.json();
}

const server = new Server(
  { name: "jira-workflow", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler("tools/list", async () => ({
  tools: [
    {
      name: "create_bug_from_error",
      description: "Create a bug ticket from an error log or stack trace",
      inputSchema: {
        type: "object",
        properties: {
          errorMessage: { type: "string" },
          stackTrace: { type: "string" },
          affectedUrl: { type: "string" },
          reproductionSteps: { type: "array", items: { type: "string" } },
          severity: { enum: ["critical", "major", "minor", "trivial"] }
        },
        required: ["errorMessage"]
      }
    },
    {
      name: "link_pr_to_ticket",
      description: "Add a PR link to a Jira ticket and update status",
      inputSchema: {
        type: "object",
        properties: {
          ticketKey: { type: "string" },
          prUrl: { type: "string" },
          transitionTo: { enum: ["In Review", "In Progress"] }
        },
        required: ["ticketKey", "prUrl"]
      }
    },
    {
      name: "generate_release_notes",
      description: "Generate release notes from completed tickets",
      inputSchema: {
        type: "object",
        properties: {
          version: { type: "string" },
          sinceVersion: { type: "string" }
        },
        required: ["version"]
      }
    },
    {
      name: "find_related_tickets",
      description: "Find tickets related to a piece of code or error",
      inputSchema: {
        type: "object",
        properties: {
          searchTerms: { type: "array", items: { type: "string" } },
          includeResolved: { type: "boolean", default: false }
        },
        required: ["searchTerms"]
      }
    }
  ]
}));

server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "create_bug_from_error") {
    const priorityMap = {
      critical: "1",
      major: "2",
      minor: "3",
      trivial: "4"
    };

    // Extract likely component from error
    const componentGuess = guessComponentFromError(args.errorMessage, args.stackTrace);

    const issueData = {
      fields: {
        project: { key: process.env.JIRA_PROJECT_KEY },
        issuetype: { name: "Bug" },
        summary: truncate(args.errorMessage, 100),
        description: {
          type: "doc",
          version: 1,
          content: [
            {
              type: "heading",
              attrs: { level: 3 },
              content: [{ type: "text", text: "Error Message" }]
            },
            {
              type: "codeBlock",
              attrs: { language: "text" },
              content: [{ type: "text", text: args.errorMessage }]
            },
            ...(args.stackTrace ? [
              {
                type: "heading",
                attrs: { level: 3 },
                content: [{ type: "text", text: "Stack Trace" }]
              },
              {
                type: "codeBlock",
                attrs: { language: "text" },
                content: [{ type: "text", text: args.stackTrace }]
              }
            ] : []),
            ...(args.reproductionSteps ? [
              {
                type: "heading",
                attrs: { level: 3 },
                content: [{ type: "text", text: "Reproduction Steps" }]
              },
              {
                type: "orderedList",
                content: args.reproductionSteps.map(step => ({
                  type: "listItem",
                  content: [{
                    type: "paragraph",
                    content: [{ type: "text", text: step }]
                  }]
                }))
              }
            ] : [])
          ]
        },
        priority: { id: priorityMap[args.severity || "major"] },
        ...(componentGuess && { components: [{ name: componentGuess }] })
      }
    };

    const issue = await jiraRequest("/issue", {
      method: "POST",
      body: JSON.stringify(issueData)
    });

    return {
      content: [{
        type: "text",
        text: `Created bug ticket: ${issue.key}\nURL: ${JIRA_HOST}/browse/${issue.key}`
      }]
    };
  }

  if (name === "generate_release_notes") {
    // Find all tickets in the version
    const jql = `project = ${process.env.JIRA_PROJECT_KEY} ` +
      `AND fixVersion = "${args.version}" AND status = Done`;
    const results = await jiraRequest(
      `/search?jql=${encodeURIComponent(jql)}`
    );

    const grouped = {
      features: [],
      bugs: [],
      improvements: [],
      other: []
    };

    for (const issue of results.issues) {
      const type = issue.fields.issuetype.name.toLowerCase();
      const entry = {
        key: issue.key,
        summary: issue.fields.summary
      };

      if (type.includes("feature") || type.includes("story")) {
        grouped.features.push(entry);
      } else if (type.includes("bug")) {
        grouped.bugs.push(entry);
      } else if (type.includes("improvement")) {
        grouped.improvements.push(entry);
      } else {
        grouped.other.push(entry);
      }
    }

    const releaseNotes = `
# Release Notes: ${args.version}

## New Features
${grouped.features.map(f => `- [${f.key}] ${f.summary}`).join("\n") || "None"}

## Bug Fixes
${grouped.bugs.map(b => `- [${b.key}] ${b.summary}`).join("\n") || "None"}

## Improvements
${grouped.improvements.map(i => `- [${i.key}] ${i.summary}`).join("\n") || "None"}

## Other Changes
${grouped.other.map(o => `- [${o.key}] ${o.summary}`).join("\n") || "None"}

---
Total tickets: ${results.issues.length}
    `.trim();

    return {
      content: [{ type: "text", text: releaseNotes }]
    };
  }

  // ... handle other tools
});

function guessComponentFromError(message: string, stackTrace?: string): string | null {
  // Simple heuristic - extend based on your codebase
  const text = `${message} ${stackTrace || ""}`.toLowerCase();
  if (text.includes("checkout") || text.includes("payment")) return "Checkout";
  if (text.includes("auth") || text.includes("login")) return "Authentication";
  if (text.includes("api") || text.includes("endpoint")) return "Backend";
  if (text.includes("ui") || text.includes("render")) return "Frontend";
  return null;
}

function truncate(str: string, length: number): string {
  return str.length > length ? str.substring(0, length - 3) + "..." : str;
}

const transport = new StdioServerTransport();
await server.connect(transport);
