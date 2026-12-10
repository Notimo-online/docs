# WordPress Plugin

The official Notimo plugin connects a WordPress site to Notimo without custom
integration code. It loads Notimo on every public-facing page and also works
with WooCommerce sites.

<div class="grid cards" markdown>

-   :fontawesome-brands-wordpress:{ .lg .middle } __WordPress.org (recommended)__

    ---

    Install and update the plugin directly from your WordPress dashboard.

    [:octicons-arrow-right-24: Notimo on WordPress.org](https://wordpress.org/plugins/notimo/){ target="_blank" rel="noopener" }

-   :fontawesome-brands-github:{ .lg .middle } __GitHub release__

    ---

    Download the plugin ZIP from the official GitHub repository.

    [:octicons-download-24: notimo-1.1.0.zip](https://github.com/Notimo-online/notimo-wp-plugin/releases/download/v1.1.0/notimo-1.1.0.zip)

</div>

After installation, enter your Notimo
<a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a>
in the plugin settings. Get it from the Notimo panel under the **Setup** menu.

## Requirements

- WordPress `5.8` or later
- PHP `7.4` or later
- License: `GPLv2 or later`

See the [WordPress.org plugin page](https://wordpress.org/plugins/notimo/){ target="_blank" rel="noopener" }
for the latest version and the WordPress versions it has been tested with.

## Installation

=== "From WordPress.org (recommended)"

    1. In your WordPress admin, go to **Plugins → Add New Plugin**.
    2. Search for **Notimo**.
    3. On the **Notimo** plugin card, click **Install Now**, then **Activate**.
    4. Open **Notimo** in the WordPress admin menu.
    5. Enter and save your Notimo
       <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a>.

    !!! tip "Automatic updates"

        Plugins installed from WordPress.org receive updates in your dashboard
        under **Dashboard → Updates**. You can also turn on **Enable
        auto-updates** for Notimo on the **Plugins** page.

=== "Upload a ZIP file"

    Use this method if your site cannot install plugins from WordPress.org, or
    if you need a specific version.

    1. Download the plugin ZIP from
       [WordPress.org](https://wordpress.org/plugins/notimo/){ target="_blank" rel="noopener" }
       (click **Download**) or from the
       [GitHub release](https://github.com/Notimo-online/notimo-wp-plugin/releases/download/v1.1.0/notimo-1.1.0.zip).
    2. In your WordPress admin, go to **Plugins → Add New Plugin → Upload Plugin**.
    3. Choose the ZIP file and click **Install Now**, then **Activate**.
    4. Open **Notimo** in the WordPress admin menu.
    5. Enter and save your Notimo
       <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a>.

=== "Manual (FTP)"

    1. Download and unzip the plugin ZIP.
    2. Upload the `notimo` folder to `/wp-content/plugins/`.
    3. Activate **Notimo** from **Plugins**.
    4. Open **Notimo** in the WordPress admin menu.
    5. Enter and save your Notimo
       <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a>.

!!! note "Install from one source only"

    Use either the WordPress.org version or the GitHub ZIP, not both. Both
    install the same plugin into the `notimo` folder. If you installed from
    GitHub before, you can switch to WordPress.org updates by deactivating and
    deleting the plugin, then installing it from **Plugins → Add New Plugin**.
    Your license code must be entered again after reinstalling.

## Configuration

The SDK is disabled when the license field is empty.

The code is added through WordPress's `wp_head` hook, immediately before the
closing `</head>` tag produced by the active theme.

Notimo also validates the connected domain before serving the service. If the
domain does not match the one configured in the Notimo panel, is not set
there, or has not been verified, Notimo will not show or serve the service.

## Usage

After activation and configuration, the plugin loads Notimo on every
public-facing page.

Common operational checks:

- Confirm the plugin remains active after updates.
- Verify the site can reach Notimo services from the server environment.
- Test the connection after changing domain, environment, or credentials.
- Confirm the
  <a href="https://app.notimo.online/setup" target="_blank" rel="noopener noreferrer">license code</a>
  is saved if Notimo does not load.

## Troubleshooting

If the plugin does not connect as expected:

1. Verify the plugin is installed and active.
2. Recheck the configured Notimo values in the WordPress admin.
3. Confirm outbound network access from the WordPress host.
4. Reinstall the plugin from WordPress.org if files were modified or
   deployment changed.
