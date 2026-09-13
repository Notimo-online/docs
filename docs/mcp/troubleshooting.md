# Troubleshooting

### 404 for `POST /mcp`

Use:

```text
https://mcp.notimo.online/mcp
```

### The tools do not appear

Reconnect the MCP server and refresh the client’s tool list. The client should
call `tools/list` after initialization.

### Authorization failure

Check that the header is exactly:

```http
Authorization: Bearer YOUR_NOTIMO_TOKEN
```

There must be one space between `Bearer` and the token.
