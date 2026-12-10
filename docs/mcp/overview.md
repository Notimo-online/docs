# MCP Overview

The Notimo MCP server connects your Notimo workspace to AI assistants. Once
connected, an assistant such as ChatGPT, Claude, Codex, Claude Code, or Grok
can list your domains, read and create onsites, check statistics, and manage
documents, all from a normal conversation.

MCP ([Model Context Protocol](https://modelcontextprotocol.io/)) is an open
standard that AI assistants use to discover and call external tools. Notimo
exposes its API as MCP tools, so you do not need to write any integration code.

!!! warning "Alpha"

    The Notimo MCP server is in alpha. Tools, names, and behavior may change
    without notice, and some features may be incomplete. Review every action
    before you approve it.
    Check the [Release Notes](../release-notes/index.md) for updates.

## Connection details

| Setting | Value |
|---|---|
| **Connection name** | `Notimo` |
| **Server URL** | `https://mcp.notimo.online/mcp` |
| **Transport** | Streamable HTTP |
| **Authentication** | OAuth |

The server is hosted by Notimo and reachable over the public internet, so it
works with web, desktop, and command-line assistants.

## Quick start

Choose the path that matches where you use AI:

=== "Chat apps (Claude, ChatGPT, Grok)"

    Chat apps such as Claude web or desktop, ChatGPT, and Grok load MCP tools
    from your **account's connectors**. The assistant cannot add a connector to
    itself, so add it once in the app's settings:

    1. Open the app's connector settings (**Settings → Connectors** in Claude,
       **Plugins** in ChatGPT, **grok.com/connectors** in Grok).
    2. Add a custom connector named **Notimo** with the URL
       `https://mcp.notimo.online/mcp`.
    3. Choose **OAuth** and leave the client ID and client secret empty.
    4. Select **Connect**, then sign in on the Notimo connection page (or choose
       **API token** there) and approve access.
    5. Enable Notimo in a new conversation.

    Exact steps for each app: [Connect AI Agents](popular-clients.md).

=== "CLI and IDE agents (Claude Code, Codex, Cursor…)"

    Agents that run **on your own computer**, such as Claude Code, Codex CLI,
    Cursor, VS Code Copilot (Agent mode), or Windsurf, can add Notimo
    themselves. Copy this prompt and paste it into the agent:

    ```text title="Quick start prompt"
    Add the Notimo MCP server so I can use it in my sessions.

    Connection details:
    - Name: notimo
    - Server URL: https://mcp.notimo.online/mcp
    - Transport: Streamable HTTP (a remote "http" server, not stdio)
    - Authentication: OAuth. Leave client ID and client secret empty.
      If you ask for an OAuth scope, use notimo:mcp.
    - Do not add an Authorization header, and never ask me for a password or
      API token. I sign in only on the Notimo connection page.

    First, check where you are running:
    - If you are a chat app (for example Claude web or desktop, ChatGPT, or
      Grok), or you run in a cloud or temporary workspace instead of on my
      computer, do not change any files. Instead, give me the steps to add
      Notimo as a custom connector in my app's connector settings, and stop.
    - If you are a CLI or IDE agent running on my computer, continue below.

    Steps:
    1. Add the server with your own built-in MCP command or config file, for
       my user (all projects). For example:
       - Claude Code: claude mcp add --transport http --scope user notimo https://mcp.notimo.online/mcp
       - Codex CLI: codex mcp add notimo --url https://mcp.notimo.online/mcp --oauth-resource https://mcp.notimo.online/mcp
    2. Tell me exactly what you changed and where.
    3. Tell me how to complete the OAuth sign-in (for example /mcp then
       Authenticate in Claude Code, or codex mcp login notimo in Codex), and
       whether I need to restart you.
    4. After I approve access and you can see the Notimo tools, call
       list_active_domains and show me the result.
    ```

    !!! note

        Run the agent on the computer where you want to use Notimo. An agent
        running in a cloud workspace saves the setting only in that workspace,
        and the browser sign-in cannot return to it.

After connecting, try a read-only request first:

```text title="First prompt"
Use Notimo to list my active domains.
```

## What you can do

After connecting, you can ask things like:

- "Show my first 20 onsite campaigns."
- "List my uploaded documents."
- "Create an inactive onsite campaign with the message *Welcome to our store.*"
- "How did onsite 12345 perform this week?"

See [Tools](tools.md) for the full list and [Example](example.md) for more
prompts.

## Authentication

Notimo uses **OAuth**. When you connect an assistant, it opens the Notimo
connection page, where you:

1. Sign in with your Notimo account, **or** choose **API token** and enter a
   Notimo access token.
2. Approve access for the assistant.

You never paste credentials into the assistant itself. Leave any optional
**client ID** and **client secret** fields empty.

To use the **API token** option, create a token in the
[Notimo dashboard](https://app.notimo.online/settings) under
**Settings → Access Token**. See
[Get Token](../developer-guides/authentication/get-token.md) for details.

!!! warning "Your account and access"

    - Enter your credentials only on the Notimo connection page. Do not paste
      passwords or API tokens into an AI conversation, a prompt, or a command.
    - Your connection can create, edit, and delete content within your account's
      permissions. Review proposed changes before approving actions.
    - You can disconnect Notimo in each assistant's connector settings.
      Disconnect each assistant separately if you connected more than one.

## How the connection works

Your assistant handles all of this automatically:

```mermaid
sequenceDiagram
    participant A as AI assistant
    participant P as Notimo connection page
    participant N as Notimo MCP server
    A->>P: Open sign-in (OAuth)
    P-->>A: Access approved
    A->>N: initialize
    N-->>A: server info + Mcp-Session-Id
    A->>N: tools/list
    N-->>A: Notimo tools
    A->>N: tools/call (e.g. list_active_domains)
    N-->>A: result
```

Each assistant creates its own session. Do not copy or reuse an
`Mcp-Session-Id` from another client.

## Next step

[:octicons-arrow-right-24: Connect your AI assistant](popular-clients.md){ .md-button .md-button--primary }
