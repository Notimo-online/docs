# Example

## Example requests for an AI agent

After connecting, start with a read-only request:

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

```text
Find onsite 12345 and update its title to "Updated promotion".
```

Review proposed changes before approving actions. Your connection can create,
edit, and delete content within your account's permissions. Clients should ask
for confirmation before calling `delete_onsite` or changing an onsite's status.

## Direct HTTP smoke test

For developers: this verifies that the MCP endpoint is reachable with an API
token. Assistants that use OAuth do not need this test.

```bash
curl -i -X POST https://mcp.notimo.online/mcp \
  -H "Authorization: Bearer $NOTIMO_API_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "Mcp-Protocol-Version: 2025-11-25" \
  --data '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "initialize",
    "params": {
      "protocolVersion": "2025-11-25",
      "capabilities": {},
      "clientInfo": {
        "name": "client-test",
        "version": "1.0"
      }
    }
  }'
```

A successful response has HTTP status `200` and includes an
`Mcp-Session-Id` response header.

## Multiple agents or users

Several clients may connect to the same MCP server. Each client must:

- Use the same MCP URL.
- Authenticate with a valid token.
- Create and retain its own MCP session.
- Avoid sharing session IDs with other clients.

Read operations can run concurrently. Coordinate write operations affecting the
same onsite to avoid overwriting another user’s changes. Before updating or
deleting an onsite, fetch it again and verify that its current contents are
still expected.
