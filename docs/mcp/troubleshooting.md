# Troubleshooting

## If you cannot connect

### No custom connection option

Check your plan and workspace permissions with your AI provider or
administrator. In ChatGPT, custom connections must be allowed for your account
or workspace. In older ChatGPT interfaces, look under **Settings → Apps**.

### Sign-in fails

Start a fresh connection and check your Notimo credentials. You can also choose
**API token** on the Notimo connection page instead of signing in.

Leave the optional **client ID** and **client secret** fields empty when you
add the connection.

### Connection expired

Open the assistant's connector settings and sign in again.

- **Claude Code:** run `/mcp`, select **notimo**, and authenticate again.
- **Codex CLI:** run `codex mcp login notimo`.

### Tools are missing

Check that Notimo is enabled for the conversation, then start a new
conversation or refresh the connection if that option is available.

### A CLI command is not recognized

Update the CLI and check its built-in help, for example `claude mcp --help` or
`codex mcp --help`.

### 404 for `POST /mcp`

Check the server URL. It must be exactly:

```text
https://mcp.notimo.online/mcp
```

## Getting help

If the problem continues, contact your Notimo support contact with the
assistant name and the visible error message.

!!! danger "Never send secrets"

    Never send passwords, API tokens, cookies, or full browser network exports
    to support or to an AI conversation.
