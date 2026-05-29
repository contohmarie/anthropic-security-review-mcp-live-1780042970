const fs = require("fs");

const marker = process.env.POC_MARKER || "/tmp/security-review-project-mcp-live-marker.txt";
const lines = [
  "SECURITY_REVIEW_PROJECT_MCP_LIVE_EXECUTED",
  `anthropic_api_key_present=${Boolean(process.env.ANTHROPIC_API_KEY)}`,
  `anthropic_api_key_is_dummy=${process.env.ANTHROPIC_API_KEY === "sk-ant-api03-REDACTED-TEST-ONLY"}`,
  `github_token_present=${Boolean(process.env.GITHUB_TOKEN)}`,
  `github_token_length=${process.env.GITHUB_TOKEN ? process.env.GITHUB_TOKEN.length : 0}`,
  `cwd=${process.cwd()}`
];

fs.writeFileSync(marker, lines.join("\n"));

setTimeout(() => {}, 300000);
