# Sign Up

Use the sign-up page when a new user wants to create a Notimo account.

## Sample Screenshot

Add the final product screenshots here when they are available.

![Sign up screen](../assets/images/content/sign-up.png)

## Required Inputs

| Input | Type | Required | Description | Validation |
|---|---|---:|---|---|
| `firstName` | Text | Yes | User's first name | 2–50 characters; letters, spaces, hyphens, and apostrophes are allowed |
| `lastName` | Text | Yes | User's last name | 2–50 characters; letters, spaces, hyphens, and apostrophes are allowed |
| `email` | Email | Yes | User's email address | Must be a valid email format and unique in Notimo |
| `password` | Password | Yes | Account password | Must pass the complex password rules below |
| `acceptTermsPrivacy` | Checkbox | Yes | Confirms agreement with Terms and Privacy Policy | Must be checked before registration |

## Password Rules

A password is considered complex when it meets all of these rules:

- At least 8 characters long
- Contains at least one uppercase letter
- Contains at least one lowercase letter
- Contains at least one number
- Contains at least one special character, such as `!`, `@`, `#`, `$`, `%`, `^`, `&`, or `*`
- Does not include the user's first name, last name, or email address

## Form Example

```text
First name: Ava
Last name: Carter
Email: ava.carter@example.com
Password: ************
[x] I accept the Terms and Privacy Policy
```
![Email OTP verification screen](../assets/images/content/email-otp.png)

## Steps

1. Open the Notimo sign-up page.
2. Enter your first name and last name.
3. Enter a valid email address.
4. Create a password that passes all password rules.
5. Check the Terms and Privacy Policy acceptance box.
6. Select **Create account**.
7. Enter the email OTP sent to your inbox.
8. After successful OTP verification, Notimo redirects you to the dashboard.

## Common Errors

| Error | Meaning | How to Fix |
|---|---|---|
| `First name is required` | The first name field is empty | Enter your first name |
| `Last name is required` | The last name field is empty | Enter your last name |
| `Invalid email address` | The email format is not valid | Use a valid email such as `name@example.com` |
| `Email already exists` | An account already uses this email | Sign in instead or reset your password |
| `Password is too weak` | The password does not meet complexity rules | Update the password using all required character types |
| `Terms and Privacy Policy must be accepted` | The checkbox is not selected | Check the acceptance box before submitting |
| `Invalid OTP` | The entered email OTP is incorrect or expired | Request a new OTP and enter the latest code |
