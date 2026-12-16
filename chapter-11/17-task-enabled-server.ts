import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new Server({
  name: "data-processor",
  version: "1.0.0"
}, {
  capabilities: {
    tools: {},
    // Declare task support
    tasks: {
      supported: true,
      // Which request types can be async
      taskableRequests: ["tools/call"]
    }
  }
});

// Track active tasks
const activeTasks = new Map();

server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "process_large_dataset") {
    // Check if client requested async execution
    if (request.params._meta?.task) {
      const taskId = crypto.randomUUID();

      // Start background processing
      processDatasetAsync(taskId, args).catch(console.error);

      // Return task ID immediately
      return {
        _meta: {
          task: {
            id: taskId,
            status: "running",
            progress: { current: 0, total: 100 }
          }
        },
        content: [{
          type: "text",
          text: `Task started. ID: ${taskId}`
        }]
      };
    }

    // Synchronous fallback for smaller datasets
    return processDatasetSync(args);
  }
});

async function processDatasetAsync(taskId: string, args: any) {
  activeTasks.set(taskId, { status: "running", progress: 0 });

  const totalRecords = args.recordCount || 10000;
  const batchSize = 1000;

  for (let processed = 0; processed < totalRecords; processed += batchSize) {
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Update progress
    const progress = Math.min(100, (processed / totalRecords) * 100);
    activeTasks.set(taskId, {
      status: "running",
      progress: Math.round(progress)
    });
  }

  // Mark complete with result
  activeTasks.set(taskId, {
    status: "completed",
    progress: 100,
    result: {
      recordsProcessed: totalRecords,
      errors: 0,
      outputFile: `/tmp/processed-${taskId}.json`
    }
  });
}

// Handle task status queries
server.setRequestHandler("tasks/status", async (request) => {
  const taskId = request.params.taskId;
  const task = activeTasks.get(taskId);

  if (!task) {
    throw new Error(`Task ${taskId} not found`);
  }

  return {
    id: taskId,
    status: task.status,
    progress: { current: task.progress, total: 100 },
    result: task.status === "completed" ? task.result : undefined
  };
});
