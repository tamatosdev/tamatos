import { defineCliConfig } from "sanity/cli";

// Lets `npx sanity ...` commands (exec, dataset export) find the project.
export default defineCliConfig({
  api: { projectId: "dqyqsbas", dataset: "production" },
});
