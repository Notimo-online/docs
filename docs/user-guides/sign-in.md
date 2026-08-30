# Sign In

Use the sign-in page when you already have a Notimo account.

## Sample Screenshot

Add the final product screenshot here when it is available.

![Sign in screen](../assets/images/content/sign-in.png)

## Required Inputs

| Input | Type | Required | Description | Validation |
|---|---|---:|---|---|
| `email` | Email | Yes | Account email address | Must be a valid email format |
| `password` | Password | Yes | Account password | Cannot be empty |

## Form Example

```text
Email: ava.carter@example.com
Password: ************
```

## Steps

1. Open the Notimo sign-in page.
2. Enter the email address used during registration.
3. Enter your password.
4. Select **Sign in**.
5. If multi-factor authentication is enabled, complete the extra verification step.
6. After successful sign-in, Notimo redirects you to the dashboard.

![Dashboard screen](../assets/images/content/dashboard.png)

## Common Errors

| Error | Meaning | How to Fix |
|---|---|---|
| `Email is required` | The email field is empty | Enter your email address |
| `Password is required` | The password field is empty | Enter your password |
| `Invalid email or password` | The credentials do not match an account | Check your email and password or reset your password |
| `Account is not verified` | Email verification is still pending | Complete email verification from the sign-up flow |
| `Account is locked` | Too many failed attempts occurred | Wait before trying again or contact support |

## Security Tips

- Use a unique password that you do not use on other websites.
- Do not share your password with anyone.
- Sign out when using a shared or public device.
