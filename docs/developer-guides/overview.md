# Developer Guides Overview

Developer Guides cover the API workflow used by frontend, backend, and platform teams integrating Notimo.

Every V1 route requires `Authorization: Bearer <token>`, and JSON requests should send `Accept: application/json` plus `Content-Type: application/json` when a body is present.

## What This Section Covers

- Getting an API token
- Calling the authenticated V1 API
- Managing onsites
- Loading the setup script
- Retrieving active domains
- Working with S3-backed document storage

## Recommended Flow

1. Create an access token in the dashboard.
2. Confirm the token is stored securely.
3. Read the getting started guide for the base URL and request format.
4. Use the endpoint-specific pages for onsites, setup, and storage.

## Guide Map

| Guide | Purpose |
|---|---|
| [Get Token](authentication/get-token.md) | Create an API access token and understand token handling rules |
| [Getting Started](getting-started.md) | Set up the base URL and authentication header for V1 requests |
| [Get Onsite List](onsite/get-onsite-list.md) | List tenant onsites |
| [Create Onsite](onsite/create-onsite.md) | Create a full onsite definition |
| [Create Simple Onsite](onsite/create-onsite-simple.md) | Create a minimal onsite definition |
| [Update Onsite](onsite/update-onsite.md) | Update an existing onsite |
| [Update Onsite Status](onsite/update-onsite-status.md) | Change only the active state for an onsite |
| [Get Onsite Attributes](onsite/get-onsite-attributes.md) | List supported onsite attribute keys |
| [Get Onsite Countries](onsite/get-onsite-countries.md) | List supported countries |
| [Get Onsite Languages](onsite/get-onsite-languages.md) | List supported languages |
| [Get Setup Script](setup/get-setup-script.md) | Retrieve the tenant setup script |
| [Get Active Domains](setup/get-domains.md) | List active tenant domains |
| [Storage pages](storage/get-documents.md) | Browse the document storage endpoints |

## Security Principles

- Store access tokens in server-side environment variables or secret managers.
- Do not expose tokens in frontend code, public repositories, logs, or browser storage.
- Revoke tokens immediately if they are leaked or no longer needed.
