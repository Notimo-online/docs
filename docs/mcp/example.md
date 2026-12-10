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

## Multiple agents or users

Several clients may connect to the same MCP server. Each client must:

- Use the same MCP URL.
- Complete its own Notimo sign-in (OAuth).
- Create and retain its own MCP session.
- Avoid sharing session IDs with other clients.

Read operations can run concurrently. Coordinate write operations affecting the
same onsite to avoid overwriting another user’s changes. Before updating or
deleting an onsite, fetch it again and verify that its current contents are
still expected.
