# MCP Overview

This guide is for clients and AI agents that need to use the Notimo MCP server.
It explains how to connect, authenticate, discover tools, and perform common
operations.

## Connection details

Use this MCP endpoint:

```text
https://mcp.notimo.online/mcp
```

Your MCP client must support the **Streamable HTTP** transport.

## Required authentication

Every request must include a Notimo [API token](https://app.notimo.online/settings):

```http
Authorization: Bearer YOUR_NOTIMO_TOKEN
```

Keep the token private. Do not place it in prompts, source control, screenshots,
or publicly shared configuration files.

## CLI and web recommendations

For local development and automation, Claude Code and VS Code Agent mode are easiest because they connect directly to a local endpoint. For hosted browser use, deploy behind HTTPS or use an approved secure tunnel before connecting Claude.ai or ChatGPT. Cursor, Windsurf, and Cline are convenient desktop/IDE clients. Client capabilities and plan requirements change, so verify official documentation before production deployment.
