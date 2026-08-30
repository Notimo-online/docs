# Add SDK Script

Use this guide after you add and verify a domain in Notimo. The SDK script should be installed with the license code from **Setup** in the Notimo panel.

The script can be added in plain HTML, React.js, or Next.js.

## Script Example

```html
<!-- Start Notimo -->
<script>
  const license_code = 'xxxxx_12345';
  const script = document.createElement('script');
  script.src = `https://client.notimo.online/sdk.js?license_code=xxxxx_123456`;
  script.async = true;
  document.head.appendChild(script);
</script>
<!-- End Notimo -->
```

## HTML

Use the script directly in the page `<head>` or before `</body>`.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <script>
      const license_code = 'xxxxx_12345';
      const script = document.createElement('script');
      script.src = `https://client.notimo.online/sdk.js?license_code=xxxxx_123456`;
      script.async = true;
      document.head.appendChild(script);
    </script>
  </head>
  <body>
    <h1>My site</h1>
  </body>
</html>
```

## React.js

If you are using React for a static HTML page or server-rendered template, add the script in the page markup.

```html
<!-- Start Notimo -->
<script>
  const license_code = 'xxxxx_12345';
  const script = document.createElement('script');
  script.src = `https://client.notimo.online/sdk.js?license_code=xxxxx_123456`;
  script.async = true;
  document.head.appendChild(script);
</script>
<!-- End Notimo -->
```

## Next.js

Place the script in the top-level layout component so it loads once across the app.

```tsx
import Script from 'next/script';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script id="notimo-sdk" strategy="beforeInteractive">
          {`
            const license_code = 'xxxxx_12345';
            const script = document.createElement('script');
            script.src = \`https://client.notimo.online/sdk.js?license_code=xxxxx_123456\`;
            script.async = true;
            document.head.appendChild(script);
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
```

## Notes

- Replace the example license code with the value from **Setup** in the Notimo panel.
- Load the script only once per page.
- Keep the script on the public site, not in server-only code.
