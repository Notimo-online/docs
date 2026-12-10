# Configuration

Most assistants only need the server URL. They handle the sign-in through
OAuth.

| Setting | Value |
|---|---|
| **Name** | `notimo` |
| **Transport** | Streamable HTTP |
| **URL** | `https://mcp.notimo.online/mcp` |
| **Authentication** | OAuth (leave client ID and client secret empty) |
| **OAuth scope**, if asked | `notimo:mcp` |

For step-by-step instructions for each assistant, see
[Connect AI Agents](popular-clients.md).

## MCP client configuration

Clients that use a JSON configuration file need only the URL:

```json
{
  "mcpServers": {
    "notimo": {
      "type": "http",
      "url": "https://mcp.notimo.online/mcp"
    }
  }
}
```

After saving, use the client's *Connect*, *Sign in*, or *Authenticate* action.
The client opens the Notimo connection page, where you sign in, or choose
**API token**, and approve access.

## Clients without OAuth

Use this only if your client cannot sign in with OAuth. Send a Notimo API
token from an environment variable:

```json
{
  "mcpServers": {
    "notimo": {
      "type": "http",
      "url": "https://mcp.notimo.online/mcp",
      "headers": {
        "Authorization": "Bearer ${NOTIMO_API_TOKEN}"
      }
    }
  }
}
```

Set `NOTIMO_API_TOKEN` in the environment used to start the client. Create the
token in the [Notimo dashboard](https://app.notimo.online/settings) under
**Settings → Access Token**.

!!! warning

    Never write the token itself into a configuration file, a prompt, or source
    control.

## What happens when the client connects

An MCP client normally performs these steps automatically:

1. Completes the OAuth sign-in and approval on the Notimo connection page.
2. Connects to the MCP URL and sends `initialize`.
3. Stores the returned `Mcp-Session-Id`.
4. Sends `notifications/initialized`.
5. Calls `tools/list`.
6. Shows the available Notimo tools to the assistant.

Do not manually copy or reuse another client's `Mcp-Session-Id`. Each client or
assistant should establish its own session.
