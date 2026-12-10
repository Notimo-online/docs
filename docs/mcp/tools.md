# Tools

The Notimo MCP server exposes the tools below. Your AI agent discovers them
automatically after connecting, so you never need to call them by name. Ask in
plain language, and the agent picks the right tool.

Tools marked :material-pencil-outline: change data. Most clients ask you to
approve these before they run. Tools marked :material-alert-outline: cannot be
undone.

!!! tip "Drafts first"

    When creating onsites, feed items, or embedded items, ask the agent to
    create them as **inactive** (`active: false`). Review them in the Notimo
    dashboard, then activate them.

## Account and setup

| Tool | Description |
|---|---|
| `get_sdk_script` | Returns the Notimo SDK installation snippet for your site. |
| `list_active_domains` | Lists active domains for the account. |
| `get_valid_domain_list` | Lists domains that are valid and available for the account. |
| `get_embed_code` | Returns the `<notimo-embedded>` placement tag for an embedded item, or loading instructions for the feed. |

## Targeting metadata

| Tool | Description |
|---|---|
| `list_onsite_attributes` | Lists available targeting attributes. |
| `list_countries` | Lists countries available for targeting. |
| `list_languages` | Lists languages available for targeting. |

## Onsites

| Tool | Description |
|---|---|
| `list_onsites(limit, page)` | Lists onsites with pagination. |
| `get_onsite(id)` | Gets one onsite by ID. |
| `create_onsite(onsite)` :material-pencil-outline: | Creates a fully configured onsite (targeting, schedule, position, triggers). |
| `create_simple_onsite(html, active)` :material-pencil-outline: | Creates an onsite from HTML only. |
| `update_onsite(id, changes)` :material-pencil-outline: | Partially updates an onsite. |
| `set_onsite_status(id, active)` :material-pencil-outline: | Activates or deactivates an onsite. |
| `delete_onsite(id)` :material-alert-outline: | Permanently deletes an onsite. |

## Feed

The floating feed shows a list of items behind a single icon on your site.
There is one feed per account.

| Tool | Description |
|---|---|
| `list_feed_items(limit, page)` | Lists feed items. |
| `get_feed_item(id)` | Gets one feed item. |
| `preview_feed` | Previews feed items, including drafts, in display order. |
| `create_feed_item(body)` :material-pencil-outline: | Creates a feed item. Requires `title`. |
| `update_feed_item(id, body)` :material-pencil-outline: | Updates a feed item. |
| `patch_feed_item(id, body)` :material-pencil-outline: | Partially updates a feed item. |
| `deactivate_feed_item(id)` :material-pencil-outline: | Hides a feed item without deleting it. |
| `get_feed_settings` | Gets the feed settings (enabled, position, icon, colors). |
| `update_feed_settings(body)` :material-pencil-outline: | Updates the feed settings. |
| `patch_feed_settings(body)` :material-pencil-outline: | Partially updates the feed settings. |

## Embedded

Embedded items render inside your page at a named placement, defined by a
`<notimo-embedded position="...">` tag.

| Tool | Description |
|---|---|
| `list_embedded_items(limit, page, position)` | Lists embedded items, optionally for one placement. |
| `get_embedded_item(id)` | Gets one embedded item. |
| `create_embedded_item(body)` :material-pencil-outline: | Creates an embedded item. Requires `title` and `position`. |
| `update_embedded_item(id, body)` :material-pencil-outline: | Updates an embedded item. |
| `patch_embedded_item(id, body)` :material-pencil-outline: | Partially updates an embedded item. |
| `deactivate_embedded_item(id)` :material-pencil-outline: | Hides an embedded item without deleting it. |
| `list_content_items(type, position, limit, page)` | Lists feed and embedded items together. |

!!! note

    Feed and embedded items have no delete tool. Use the `deactivate_*` tools
    to hide them.

## Statistics

All statistics tools accept an optional date range (`from`, `to` in
`YYYY-MM-DD`, UTC, up to 366 days; default is the last 30 days) and
`granularity` (`day`, `hour`, `minute`, `second`).

**Onsites**

| Tool | Description |
|---|---|
| `get_onsite_totals` | Total views, clicks, closes, and no-action views. Without `type`, returns a combined summary for onsite, feed, and embedded. |
| `get_onsite_statistics` | Onsite statistics as a time series. |
| `get_onsite_daily_totals` | Onsite views, clicks, and closes per time bucket, for charts. |
| `get_onsite_statistics_breakdown(field)` | Compares onsite traffic by a field such as `browser`, `device`, `os`, or `utm_campaign`. |
| `list_onsite_statistics_fields` | Lists the fields available for onsite breakdowns. |

**Feed and embedded** (`type` is `feed` or `embedded`)

| Tool | Description |
|---|---|
| `get_content_totals(type)` | Total views, clicks, closes, and no-action views. |
| `get_content_statistics(type)` | Statistics as a time series. |
| `get_content_daily_totals(type)` | Views, clicks, and closes per time bucket, for charts. |
| `get_content_statistics_breakdown(type, field)` | Compares traffic by a field, including `position`. |
| `list_content_statistics_fields(type)` | Lists the fields available for breakdowns. |

**Visitors**

| Tool | Description |
|---|---|
| `get_anonymous_statistics` | Anonymous visitor statistics for the account. |

## Documents and storage

| Tool | Description |
|---|---|
| `list_documents(limit, page)` | Lists uploaded documents with pagination. |
| `get_document(id)` | Gets a document's metadata. |
| `get_document_content(id, format)` | Reads a document's content. Use `format=json` for agents. Increases the document's view count. |
| `list_storage_objects(path)` | Lists folders and files in storage. |
| `delete_file(id)` :material-alert-outline: | Permanently deletes a file and its document. |
