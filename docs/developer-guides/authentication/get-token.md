# Get Token

Use access tokens to authenticate every Notimo V1 API request.

The API source requires `Authorization: Bearer <token>` on every V1 route.

## Create an Access Token

1. Sign in to the Notimo dashboard.
2. Go to **Settings**.
3. Open the **Access Token** tab.
4. Click **Create token**.
5. Enter a token name.
6. Enter the expiration period in days.
7. Click **Create**.
8. Copy the generated token immediately.
9. Store the token in a secure location, such as a server-side environment variable.

## Required Inputs

| Input | Type | Required | Description |
|---|---|---:|---|
| `name` | Text | Yes | Human-readable token name |
| `expireDays` | Number | Yes | Number of days before the token expires |

> [!WARNING]
> Information about token creation is not available in the OpenAPI source. This page preserves the existing dashboard workflow used by the project documentation.

## Token Visibility

The generated token is displayed only once.

After you leave the token creation screen:

- The token cannot be viewed again.
- The token cannot be rotated.
- Notimo cannot recover the token value for you.
- If you did not copy it or do not remember it, revoke the token and create a new one.

## Revoke a Token

Revoke a token when it is no longer needed, was created incorrectly, or may have been exposed.

1. Go to **Settings > Access Token**.
2. Find the token in the token list.
3. Click **Revoke**.
4. Confirm the revoke action.
5. Create a new token if your integration still needs API access.

## Usage

Send the token with API requests using the `Authorization` header.

```http
Authorization: Bearer <access_token>
```

Example:

```bash
curl "https://api.notimo.online/v1/onsite/onsites" \
  -H "Authorization: Bearer <access_token>" \
  -H "Accept: application/json"
```

## Best Practices

- Copy the token immediately after creation.
- Store the token only in secure backend configuration.
- Do not share access tokens in chat, email, screenshots, or issue trackers.
- Revoke old or unused tokens regularly.
