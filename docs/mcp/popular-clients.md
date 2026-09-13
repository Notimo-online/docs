# Popular Clients

## Claude Code (CLI)

Claude Code supports remote HTTP MCP servers:

```bash
claude mcp add --transport http notimo https://mcp.notimo.online/mcp \
  --header "Authorization: Bearer ${NOTIMO_API_TOKEN}"
claude mcp list
claude mcp get notimo
```

Start `claude` and ask it to use a Notimo tool. Use `--scope user` for all projects or `--scope project` for one project. See the [Claude Code MCP documentation](https://docs.anthropic.com/en/docs/claude-code/mcp).

## Claude Desktop and Claude.ai web

Add this server to Claude Desktop MCP settings and restart the app:

```json
{
  "mcpServers": {
    "notimo": {
      "url": "https://mcp.notimo.online/mcp",
      "headers": { "Authorization": "Bearer YOUR_NOTIMO_TOKEN" }
    }
  }
}
```

Claude.ai web custom connectors generally require workspace-admin approval and a remotely reachable HTTPS endpoint. A server available only at `https://mcp.notimo.online` cannot be reached by the hosted service. See [Anthropic MCP documentation](https://docs.anthropic.com/en/docs/mcp).

## ChatGPT web

ChatGPT custom MCP apps require Developer mode and supported Business, Enterprise, or Edu workspace access. An administrator or authorized developer must enable, test, and publish the app. Use a remote HTTPS URL such as `https://mcp.notimo.online/mcp`; ChatGPT cannot directly reach a server running only on your computer. After publishing, select the app from **Apps** in a chat. ChatGPT may request confirmation for write operations. See [OpenAI MCP app documentation](https://help.openai.com/en/articles/12584461-developer-mode-apps-and-full-mcp-connectors-in-chatgpt).

## Visual Studio Code / GitHub Copilot

Create `.vscode/mcp.json`:

```json
{
  "servers": {
    "notimo": {
      "type": "http",
      "url": "https://mcp.notimo.online/mcp",
      "headers": { "Authorization": "Bearer ${env:NOTIMO_API_TOKEN}" }
    }
  }
}
```

Open Chat in **Agent** mode, run **MCP: List Servers**, start `notimo`, and approve it. See the [VS Code MCP documentation](https://code.visualstudio.com/docs/agent-customization/mcp-servers).

## Cursor

In **Settings → Cursor Settings → MCP**, add a global or project server using the same `mcpServers` JSON shown above, then enable it in Agent mode.

## Windsurf

In **Settings → Cascade → MCP Servers**, add a remote HTTP server with name `notimo`, URL `https://mcp.notimo.online/mcp`, and header `Authorization: Bearer YOUR_NOTIMO_TOKEN`. Refresh Cascade’s MCP list.

## Cline and other MCP clients

Add a remote Streamable HTTP server with the MCP URL and bearer authorization header. Menu names vary, but the required values are always the endpoint, HTTP transport, and `Authorization: Bearer ...` header.
