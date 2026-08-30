# WordPress Plugin

The Notimo WordPress Plugin (`notimo-wp-plugin`) connects a WordPress site to Notimo using the official plugin repository:


> <a href="https://github.com/Notimo-online/notimo-wp-plugin/releases/download/v1.1.0/notimo-1.1.0.zip" target="_blank" rel="noopener noreferrer">Notimo-wp-plugin.zip</a>


It is intended for site owners and developers who want to install Notimo without custom integration code.

The plugin also works with WooCommerce sites.

After installation, enter the Notimo <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a> in the plugin settings. Get the <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a> from the Notimo panel under the Setup menu.

## Requirements

- WordPress `5.8` or later
- PHP `7.4` or later
- Tested up to WordPress `6.6`
- License: `GPLv2 or later`

## What It Does

The plugin provides a WordPress-native way to connect a site to Notimo. Use it when you want a managed plugin-based integration instead of wiring the API directly into a theme or custom application.

## Installation

1. Upload the `notimo` folder to `/wp-content/plugins/`.
2. Activate **Notimo** from **Plugins**.
3. Open **Settings → Notimo**.
4. Enter and save your Notimo <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a>.


## Configuration

The SDK is disabled when the license field is empty.

The code is added through WordPress's `wp_head` hook, immediately before the closing `</head>` tag produced by the active theme.

After you install and activate the plugin, open **Settings → Notimo** and paste the Notimo <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a> there. Get the <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a> from the Notimo panel under the Setup menu.

Notimo also validates the connected domain before serving the service. If the domain does not match the one configured in the Notimo panel, is not set there, or has not been verified, Notimo will not show or serve the service.

## Usage

After activation and configuration, the plugin loads Notimo on every public-facing page.

Common operational checks:

- Confirm the plugin remains active after updates.
- Verify the site can reach Notimo services from the server environment.
- Test the connection after changing domain, environment, or credentials.
- Confirm the <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a> is saved if Notimo does not load.

## Troubleshooting

If the plugin does not connect as expected:

1. Verify the plugin is installed and active.
2. Recheck the configured Notimo values in the WordPress admin.
3. Confirm outbound network access from the WordPress host.
4. Reinstall the plugin if files were modified or deployment changed.
