# Getting Started

This guide explains the first steps for developers who want to call Notimo APIs.

## Before You Start

Make sure you have:

- Access to the Notimo dashboard
- A verified domain in Notimo
- A configured workspace time zone
- An API access token created from [Get Token](authentication/get-token.md)

## Authentication

After you create a token from [Get Token](authentication/get-token.md), copy it and store it securely.

Send the received token in the header of every authenticated API request using the standard Bearer token format:

```http
Authorization: Bearer <access_token>
```

Replace `<access_token>` with the token generated in the Notimo dashboard.

## Base URL

Use the V1 base URL from the API source:

```text
https://api.notimo.online/v1
```

For local development, the source also documents:

```text
http://127.0.0.1:8001/v1
```

## Example Request

```bash
curl "https://api.notimo.online/v1/onsite/onsites" \
  -H "Authorization: Bearer <access_token>" \
  -H "Accept: application/json"
```

## Important Notes

- Use `Bearer` followed by one space and then the token value.
- Do not send the token in query parameters.
- Do not expose the token in frontend code or public repositories.
- If the token is lost or exposed, revoke it and create a new one from [Get Token](authentication/get-token.md).

## Common Errors

The API source lists these common responses:

| Status | Meaning | Typical body |
|---|---|---|
| 400 | Malformed or missing body value for S3 delete | `{"message":"Document ID is required in body"}` |
| 401 | Missing or invalid token, tenant, or tenant code | `{"message":"Unauthorized: no authenticated user found"}` |
| 404 | Tenant-scoped resource does not exist | `{"message":"Onsite not found"}` |
| 422 | Validation failure | `{"message":"Title is required"}` |
| 500 | Unexpected application or storage failure | `{"message":"..."}` |
