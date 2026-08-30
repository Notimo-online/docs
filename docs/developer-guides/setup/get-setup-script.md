# Get Setup Script

Use `GET /sdk/script` to retrieve the tenant license and embeddable setup script.

## Request

```http
GET /sdk/script
Authorization: Bearer <token>
Accept: application/json
```

## Response

`200 OK`

```json
{
  "license_code": "ntm_XXXXX",
  "sdk_url": "https://notimo.online/sdk.js?license_code=ntm_XXXXX",
  "script": "<!-- Start Notimo -->\n<script>...</script>\n<!-- End Notimo -->",
  "instructions": "Copy and paste the \"script\" field into the <head> or before </body> of your website pages."
}
```

## Notes

- The source does not define request parameters.
- The response is tenant-specific.
- The `script` field is the embeddable snippet returned by the API.
