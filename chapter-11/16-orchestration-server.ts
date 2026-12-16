import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// Import clients for each service
import { Octokit } from "@octokit/rest";
import { WebClient as SlackClient } from "@slack/web-api";
import JiraClient from "jira-client";

const github = new Octokit({ auth: process.env.GITHUB_TOKEN });
const slack = new SlackClient(process.env.SLACK_BOT_TOKEN);
const jira = new JiraClient({
  host: process.env.JIRA_HOST,
  basic_auth: {
    email: process.env.JIRA_EMAIL,
    api_token: process.env.JIRA_API_TOKEN
  }
});

const server = new Server(
  { name: "workflow-orchestrator", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler("tools/list", async () => ({
  tools: [
    {
      name: "start_feature",
      description: "Complete workflow to start work on a feature",
      inputSchema: {
        type: "object",
        properties: {
          ticketKey: { type: "string", description: "Jira ticket key" },
          notifyChannel: { type: "string", description: "Slack channel for updates" }
        },
        required: ["ticketKey"]
      }
    },
    {
      name: "complete_feature",
      description: "Complete workflow when a feature is merged",
      inputSchema: {
        type: "object",
        properties: {
          prNumber: { type: "number", description: "GitHub PR number" },
          notifyChannel: { type: "string" }
        },
        required: ["prNumber"]
      }
    },
    {
      name: "daily_standup_prep",
      description: "Prepare daily standup summary",
      inputSchema: {
        type: "object",
        properties: {
          githubUsername: { type: "string" },
          jiraUsername: { type: "string" }
        },
        required: ["githubUsername"]
      }
    },
    {
      name: "weekly_report",
      description: "Generate weekly engineering report",
      inputSchema: {
        type: "object",
        properties: {
          team: { type: "string" },
          sprintId: { type: "string" }
        }
      }
    }
  ]
}));

server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "start_feature") {
    const results = {
      jira: null,
      github: null,
      slack: null
    };

    // 1. Get and update Jira ticket
    const ticket = await jira.findIssue(args.ticketKey);
    await jira.transitionIssue(args.ticketKey, { transition: { name: "In Progress" }});
    results.jira = {
      key: ticket.key,
      summary: ticket.fields.summary,
      description: ticket.fields.description
    };

    // 2. Create GitHub branch
    const repo = process.env.GITHUB_REPO;
    const owner = process.env.GITHUB_OWNER;
    const branchName = `feature/${args.ticketKey}-${slugify(ticket.fields.summary)}`;

    const mainRef = await github.git.getRef({ owner, repo, ref: "heads/main" });
    await github.git.createRef({
      owner,
      repo,
      ref: `refs/heads/${branchName}`,
      sha: mainRef.data.object.sha
    });
    results.github = { branch: branchName };

    // 3. Notify Slack
    if (args.notifyChannel) {
      await slack.chat.postMessage({
        channel: args.notifyChannel,
        text: `[START] Starting work on ${args.ticketKey}: ` +
          `${ticket.fields.summary}\nBranch: \`${branchName}\``
      });
      results.slack = { notified: true };
    }

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          message: "Feature work initialized",
          ticket: results.jira,
          branch: results.github.branch,
          notification: results.slack?.notified ? "Sent" : "Skipped"
        }, null, 2)
      }]
    };
  }

  if (name === "daily_standup_prep") {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // Get GitHub activity
    const dateStr = yesterday.toISOString().split('T')[0];
    const prs = await github.search.issuesAndPullRequests({
      q: `author:${args.githubUsername} type:pr updated:>${dateStr}`
    });

    const commits = await github.repos.listCommits({
      owner: process.env.GITHUB_OWNER,
      repo: process.env.GITHUB_REPO,
      author: args.githubUsername,
      since: yesterday.toISOString()
    });

    // Get Jira activity
    const jql = `assignee = "${args.jiraUsername || args.githubUsername}" AND updated >= -1d`;
    const jiraIssues = await jira.searchJira(jql);

    const standup = {
      completed: [],
      inProgress: [],
      blockers: []
    };

    // Categorize work
    for (const pr of prs.data.items) {
      if (pr.state === "closed" && pr.pull_request?.merged_at) {
        standup.completed.push(`Merged PR: ${pr.title}`);
      } else if (pr.state === "open") {
        standup.inProgress.push(`PR in review: ${pr.title}`);
      }
    }

    for (const issue of jiraIssues.issues) {
      const status = issue.fields.status.name.toLowerCase();
      if (status === "done") {
        standup.completed.push(`${issue.key}: ${issue.fields.summary}`);
      } else if (status.includes("blocked")) {
        standup.blockers.push(`${issue.key}: ${issue.fields.summary}`);
      } else {
        standup.inProgress.push(`${issue.key}: ${issue.fields.summary}`);
      }
    }

    return {
      content: [{
        type: "text",
        text: `
## Daily Standup - ${new Date().toLocaleDateString()}

### Completed Yesterday
${standup.completed.map(c => `- ${c}`).join("\n") || "- (none)"}

### Working On Today
${standup.inProgress.map(p => `- ${p}`).join("\n") || "- (none)"}

### Blockers
${standup.blockers.map(b => `- ${b}`).join("\n") || "- None"}
        `.trim()
      }]
    };
  }

  // ... implement other tools
});

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 50);
}

const transport = new StdioServerTransport();
await server.connect(transport);
