# Connect AI Agents

Connect your Notimo workspace to ChatGPT, Claude, Codex CLI, Claude Code, Grok,
or any other MCP-capable assistant.

| Setting | Value |
|---|---|
| **Connection name** | `Notimo` |
| **Server URL** | `https://mcp.notimo.online/mcp` |
| **Authentication** | OAuth |

You never need to copy a token into your assistant. When you connect, the
assistant opens the **Notimo connection page**. Sign in with your Notimo
account, or choose **API token** on that page, and then approve access.

!!! warning "Alpha"

    The Notimo MCP server is in alpha. Setup steps, tools, and behavior may
    change.

!!! warning "Enter credentials only on the Notimo connection page"

    Do not paste passwords or API tokens into an AI conversation, a prompt, or
    the commands on this page. Leave the optional **client ID** and
    **client secret** fields empty in every client.

!!! note "Menus change often"

    AI apps update their settings screens frequently. If a menu label differs,
    use the [official client help](#official-client-help) links at the end of
    this page. The server URL and OAuth setting stay the same.

## ChatGPT

=== "ChatGPT web"

    1. Open **Plugins**, select **+**, then **Add custom MCP server**.
    2. Enter **Notimo** as the name and `https://mcp.notimo.online/mcp` as the
       server URL.
    3. Choose **OAuth**. Leave the optional client ID and client secret fields
       empty.
    4. Review the access notice and create the connection.
    5. On the Notimo connection page, sign in or choose **API token**, then
       approve.
    6. Return to ChatGPT, open a new conversation, and select Notimo using `@`
       or the tools menu.

    !!! info "Don't see Add custom MCP server?"

        Your account or workspace must allow custom connections. If the option
        is unavailable, ask your workspace administrator. In older interfaces,
        look under **Settings → Apps**.

=== "ChatGPT desktop"

    1. Open **Plugins** and look for Notimo in the same account and workspace
       you used on the web.
    2. If your desktop interface offers **Add custom MCP server**, follow the
       **ChatGPT web** steps.
    3. Otherwise, create the connection on ChatGPT web first, then check
       whether it is available in your desktop interface.

    !!! note

        Connection availability can differ by desktop mode and workspace
        policy. If Notimo is unavailable in the desktop app, use ChatGPT web.

## Claude

=== "Claude web or desktop"

    The same steps work on [claude.ai](https://claude.ai) and in the Claude
    desktop app for macOS and Windows. A connector you add in one is available
    in the other.

    1. Open **Settings → Connectors** (shown as **Customize → Connectors** in
       newer versions) and select **Add custom connector**.
    2. Enter **Notimo** and `https://mcp.notimo.online/mcp`.
    3. Use OAuth authentication. Leave the optional client ID and secret fields
       empty.
    4. Select **Connect** and complete the Notimo sign-in and approval.
    5. Return to Claude and enable Notimo for your conversation from the
       **+ → Connectors** menu.

    !!! info "Team and Enterprise plans"

        If your organization manages connectors, an administrator may need to
        add or approve Notimo for you in **Organization settings →
        Connectors**. Each member then selects **Connect** and signs in with
        their own Notimo account.

=== "Claude Code CLI"

    Run:

    ```bash
    claude mcp add --transport http --scope user notimo https://mcp.notimo.online/mcp
    claude
    ```

    Inside Claude Code, enter:

    ```text
    /mcp
    ```

    Select **notimo** and follow the browser sign-in and approval steps. To
    check the connection from your terminal, run:

    ```bash
    claude mcp list
    ```

    `--scope user` makes Notimo available in all your projects. If you already
    added Notimo as a connector on claude.ai, it also loads in Claude Code when
    you sign in with the same account.

## Codex CLI

Run these commands on the computer where you use Codex:

```bash
codex mcp add notimo \
  --url https://mcp.notimo.online/mcp \
  --oauth-resource https://mcp.notimo.online/mcp
```

If the sign-in page does not open automatically, run:

```bash
codex mcp login notimo \
  --scopes notimo:mcp \
  --oauth-client-registration dcr
```

Complete the browser sign-in and approval. Check the connection:

```bash
codex mcp list
```

Then start a new session:

```bash
codex
```

!!! tip

    If your installed Codex does not recognize an option, update Codex and try
    again.

## Grok

1. Open [grok.com/connectors](https://grok.com/connectors).
2. Select **New Connector**, then **Custom**.
3. Enter `https://mcp.notimo.online/mcp` as the server URL.
4. Complete the Notimo sign-in and approval.
5. In a conversation, ask Grok to use Notimo.

!!! info "Grok Business and Enterprise"

    A team admin adds the connector first at [console.x.ai](https://console.x.ai)
    under **Grok Business → Connectors → + Add Connector → Other**. Members then
    connect their own account at **grok.com/connectors**.

## Other MCP clients

Any assistant that supports **remote MCP servers over Streamable HTTP with
OAuth** can connect to Notimo. Look for a setting named *MCP servers*,
*Connectors*, *Tools*, or *Integrations*, and enter:

| Field | Value |
|---|---|
| Name | `notimo` |
| Type / Transport | `http`, `streamable-http`, or *Streamable HTTP* |
| URL | `https://mcp.notimo.online/mcp` |
| Authentication | OAuth (leave client ID and secret empty) |
| OAuth scope, if asked | `notimo:mcp` |

Then use the client's *Connect*, *Sign in*, or *Authenticate* action and
complete the Notimo sign-in and approval.

Configuration files differ slightly between clients. Add only the URL; the
client handles the sign-in:

=== "Standard (mcpServers)"

    Used by Cursor, Cline, and many other clients:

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

    Some clients use `"transport": "streamable-http"` instead of
    `"type": "http"`.

=== "VS Code / GitHub Copilot"

    ```json title=".vscode/mcp.json"
    {
      "servers": {
        "notimo": {
          "type": "http",
          "url": "https://mcp.notimo.online/mcp"
        }
      }
    }
    ```

    Open Chat in **Agent** mode, run **MCP: List Servers**, start `notimo`,
    and complete the sign-in.

=== "Windsurf"

    ```json title="~/.codeium/windsurf/mcp_config.json"
    {
      "mcpServers": {
        "notimo": {
          "serverUrl": "https://mcp.notimo.online/mcp"
        }
      }
    }
    ```

    Refresh the MCP list in Cascade and complete the sign-in.

??? note "Clients without OAuth support"

    If a client can only send a fixed header, it can send a Notimo API token as
    `Authorization: Bearer <token>`. Create the token in the
    [Notimo dashboard](https://app.notimo.online/settings) under
    **Settings → Access Token**, and store it in the client's secure settings
    or an environment variable, never in a prompt or a shared file. See
    [Configuration](configuration.md) for an example.

## Try your connection

Start with a read-only request:

```text
Use Notimo to list my active domains.
```

You can also ask:

```text
Show my first 20 onsite campaigns.
```

```text
List my uploaded documents.
```

```text
Create an inactive onsite campaign with the message "Welcome to our store."
```

Review proposed changes before approving actions. Your connection can access
Notimo tools for creating, editing, and deleting content within your account's
permissions. See [Tools](tools.md) for the full list.

## If you cannot connect

See [Troubleshooting](troubleshooting.md) for common problems, such as a
missing custom connection option, a failed sign-in, an expired connection, or
missing tools.

## Your account and access

Enter your credentials only on the Notimo connection page. Do not paste
passwords or API tokens into an AI conversation or add them to the commands on
this page.

You can disconnect Notimo through your assistant's connector settings.
Disconnect each assistant separately if you have connected more than one.

## Official client help

Menu labels and availability may change. For current provider instructions:

- [ChatGPT custom connections](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)
- [Codex MCP connections](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)
- [Claude custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Claude Code MCP connections](https://code.claude.com/docs/en/mcp)
- [Grok connectors](https://docs.x.ai/grok/connectors)
