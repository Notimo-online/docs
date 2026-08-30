# Verify Domain

Verify your domain to confirm that you own or control the website where Notimo services will run.

## Sample Screenshot

Add the final product screenshot here when it is available.

![Domain verification screen](../../assets/images/content/add-domain.png)

## Install Verification Script

After adding a domain, Notimo shows a verification script. Copy the script and place it in your website header or footer.

```html
<script src="https://cdn.notimo.com/notimo.js" data-domain="example.com"></script>
```

Place the script in one of these locations:

- Website `<head>` section
- Global header template
- Global footer template before the closing `</body>` tag

## Verify in Notimo

1. Return to **Setup > Domains** in Notimo.
2. Click **Verify** next to the domain.
3. Notimo checks whether the verification script exists on the website.
4. If verification succeeds, Notimo shows a success message.
5. After successful verification, you can add onsite messages and use Notimo services.

## Verification Messages

| Message | Meaning | Next Step |
|---|---|---|
| `Domain verified successfully` | Notimo found the script on your website | Start creating onsite messages or using services |
| `Verification script not found` | Notimo could not detect the script | Confirm the script is added to the header or footer |
| `Domain is unreachable` | Notimo could not access the website | Check that the domain is live and publicly accessible |

## Troubleshooting

- Make sure the script is published on the live website, not only in a local or staging build.
- Confirm that the domain entered in Notimo matches the website domain.
- Clear website cache or CDN cache after adding the script.
- Try verification again after the website deployment finishes.
