import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { WebClient } from "@slack/web-api";

const slack = new WebClient(process.env.SLACK_BOT_TOKEN);

const server = new Server(
  { name: "enhanced-slack", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler("tools/list", async () => ({
  tools: [
    {
      name: "send_deployment_notification",
      description: "Send a formatted deployment notification",
      inputSchema: {
        type: "object",
        properties: {
          channel: { type: "string" },
          version: { type: "string" },
          status: { enum: ["success", "failure", "rollback"] },
          features: { type: "array", items: { type: "string" } },
          fixes: { type: "array", items: { type: "string" } },
          duration: { type: "string" }
        },
        required: ["channel", "version", "status"]
      }
    },
    {
      name: "create_incident_thread",
      description: "Create an incident thread with proper formatting",
      inputSchema: {
        type: "object",
        properties: {
          channel: { type: "string" },
          severity: { enum: ["SEV1", "SEV2", "SEV3"] },
          title: { type: "string" },
          description: { type: "string" },
          affected_services: { type: "array", items: { type: "string" } }
        },
        required: ["channel", "severity", "title"]
      }
    },
    {
      name: "summarize_channel_activity",
      description: "Summarize recent activity in a channel",
      inputSchema: {
        type: "object",
        properties: {
          channel: { type: "string" },
          hours: { type: "number", default: 24 }
        },
        required: ["channel"]
      }
    }
  ]
}));

server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "send_deployment_notification") {
    const emoji = args.status === "success" ? "[PASS]" :
                  args.status === "failure" ? "[FAIL]" : "[WARN]";

    const blocks = [
      {
        type: "header",
        text: {
          type: "plain_text",
          text: `${emoji} Deployment ${args.version}`
        }
      },
      {
        type: "section",
        fields: [
          {
            type: "mrkdwn",
            text: `*Status:*\n${args.status.toUpperCase()}`
          },
          {
            type: "mrkdwn",
            text: `*Duration:*\n${args.duration || "N/A"}`
          }
        ]
      }
    ];

    if (args.features?.length) {
      blocks.push({
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*New Features:*\n${args.features.map(f => `- ${f}`).join("\n")}`
        }
      });
    }

    if (args.fixes?.length) {
      blocks.push({
        type: "section",
        text: {
          type: "mrkdwn",
          text: `*Bug Fixes:*\n${args.fixes.map(f => `- ${f}`).join("\n")}`
        }
      });
    }

    await slack.chat.postMessage({
      channel: args.channel,
      blocks,
      text: `Deployment ${args.version}: ${args.status}`
    });

    return {
      content: [{ type: "text", text: `Deployment notification sent to ${args.channel}` }]
    };
  }

  if (name === "create_incident_thread") {
    const severityEmoji = {
      SEV1: "[SEV1]",
      SEV2: "[SEV2]",
      SEV3: "[SEV3]"
    };

    const message = await slack.chat.postMessage({
      channel: args.channel,
      blocks: [
        {
          type: "header",
          text: {
            type: "plain_text",
            text: `${severityEmoji[args.severity]} ${args.severity}: ${args.title}`
          }
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: args.description || "Investigation in progress..."
          }
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `*Affected Services:*\n${
              (args.affected_services || [])
                .map(s => `- ${s}`).join("\n") || "TBD"
            }`
          }
        },
        {
          type: "context",
          elements: [
            {
              type: "mrkdwn",
              text: `Created: <!date^${
                Math.floor(Date.now()/1000)
              }^{date_short_pretty} at {time}|${
                new Date().toISOString()
              }>`
            }
          ]
        }
      ],
      text: `${args.severity}: ${args.title}`
    });

    return {
      content: [{
        type: "text",
        text: `Incident thread created: ${message.ts}`
      }]
    };
  }

  if (name === "summarize_channel_activity") {
    const oldest = Math.floor((Date.now() - args.hours * 60 * 60 * 1000) / 1000);

    const history = await slack.conversations.history({
      channel: args.channel,
      oldest: oldest.toString(),
      limit: 100
    });

    const messages = history.messages || [];
    const threadCount = messages.filter(m => m.thread_ts).length;
    const uniqueUsers = new Set(messages.map(m => m.user)).size;

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          channel: args.channel,
          period: `Last ${args.hours} hours`,
          totalMessages: messages.length,
          threads: threadCount,
          uniqueParticipants: uniqueUsers,
          topTopics: extractTopics(messages) // You'd implement this
        }, null, 2)
      }]
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

const transport = new StdioServerTransport();
await server.connect(transport);
