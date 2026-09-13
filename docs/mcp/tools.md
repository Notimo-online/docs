# Tools

## Available tools

### Account and metadata

- `get_sdk_script` — Returns the Notimo SDK installation snippet.
- `list_active_domains` — Lists active domains for the account.
- `get_valid_domain_list` — Returns valid domains for the account.
- `list_onsite_attributes` — Lists available targeting attributes.
- `list_countries` — Lists countries available for targeting.
- `list_languages` — Lists languages available for targeting.

### Onsites

- `list_onsites(limit, page)` — Lists onsites with pagination.
- `get_onsite(id)` — Gets one onsite by ID.
- `create_onsite(onsite)` — Creates a fully configured onsite.
- `create_simple_onsite(html, active)` — Creates an onsite from HTML.
- `update_onsite(id, changes)` — Partially updates an onsite.
- `delete_onsite(id)` — Deletes an onsite.
- `set_onsite_status(id, active)` — Activates or deactivates an onsite.

### Documents

- `list_documents(limit, page)` — Lists uploaded documents with pagination.
