# Configuration

## MCP client configuration

Use the following configuration shape in clients that accept MCP server
definitions:

```json
{
  "mcpServers": {
    "notimo": {
      "transport": "streamable-http",
      "url": "https://mcp.notimo.online/mcp",
      "headers": {
        "Authorization": "Bearer ${NOTIMO_API_TOKEN}"
      }
    }
  }
}
```

Set `NOTIMO_API_TOKEN` in the environment used to start the client. If your
client has a graphical MCP settings page, enter:

- **Name:** `notimo`
- **Transport:** `Streamable HTTP`
- **URL:** `https://mcp.notimo.online/mcp`
- **Header:** `Authorization: Bearer YOUR_NOTIMO_TOKEN`

The exact settings location differs between clients. Use the client’s MCP
configuration screen or configuration file, but keep these values unchanged.

## What happens when the client connects

An MCP client normally performs these steps automatically:

1. Connect to the MCP URL.
2. Send `initialize`.
3. Store the returned `Mcp-Session-Id`.
4. Send `notifications/initialized`.
5. Call `tools/list`.
6. Display the available Notimo tools to the agent.

Do not manually copy or reuse another client’s `Mcp-Session-Id`. Each client or
agent should establish its own session.
