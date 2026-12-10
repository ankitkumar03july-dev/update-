# AeroDrone Robotics website enquiry email setup

The Contact page now submits to the server endpoint `POST /api/contact`. The endpoint validates the submission and sends a formatted HTML + plain-text email to `info@aerodronerobotics.com` through Resend. It does not open the visitor's email application.

## Required setup before deployment

1. Create/sign in to Resend: https://resend.com/
2. Add `aerodronerobotics.com` as a sending domain in Resend and complete the DNS verification records Resend provides.
3. Create a Resend API key.
4. In Vercel, open the project → **Settings → Environment Variables** and add:
   - `RESEND_API_KEY` = the API key from Resend
   - `RESEND_FROM_EMAIL` = `AeroDrone Robotics <website@aerodronerobotics.com>` (or another sender address on the domain that Resend shows as verified)
5. Add both variables to Production (and Preview/Development if those deployments should send email), save, and redeploy.
6. Test the live Contact page with a test enquiry and check `info@aerodronerobotics.com` inbox and spam folder.

Never put the Resend API key in a `VITE_` variable or client-side code. The server endpoint reads it only from the deployment environment.

## Email contents

The email includes the submitter's name, email, phone, organisation, enquiry type, message, and submission time in India Standard Time. Replying to the notification will address the visitor's submitted email address.

## Local development

Copy `.env.example` to `.env` and replace the placeholders with your actual Resend values. Do not commit `.env` to source control.
