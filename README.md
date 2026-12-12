# AIOLEARN VIP Plan

A static Persian-language VIP registration page served by a Cloudflare Worker. Form submissions are handled by the Worker and forwarded to a Telegram group.

## Project structure

```text
.
├── public/
│   └── index.html       # Website frontend
├── worker.js            # API endpoint and Telegram integration
├── wrangler.jsonc       # Cloudflare Workers configuration
├── README.md
└── .gitignore
```

## Important: GitHub Pages is not the hosting platform for this project

This project includes a backend (`worker.js`) and uses the `/api/submit` endpoint to send form submissions to Telegram. GitHub Pages only hosts static files; it does not run Cloudflare Workers or this backend.

You can store the source code in a GitHub repository, but deploy the working website with **Cloudflare Workers**. Do not select GitHub Pages as the deployment method for this project.

## Requirements

- A GitHub account (to store the source code).
- A Cloudflare account.
- Node.js and npm installed on your computer.
- A Telegram bot and a Telegram group where the bot is allowed to send messages.

## 1. Upload the project to GitHub

1. Create a new **public or private** repository on GitHub.
2. Extract this ZIP file.
3. Upload the contents of this project folder to the repository root. The `public` folder, `worker.js`, and `wrangler.jsonc` must remain in their current relative locations.
4. Do not upload `.wrangler/`, local credentials, or your Telegram bot token.

## 2. Install and authenticate Wrangler

Open a terminal in the project folder and run:

```bash
npm install --save-dev wrangler
npx wrangler login
```

This opens a browser window so you can authorize Wrangler to access your Cloudflare account.

## 3. Configure Telegram secrets

Create a Telegram bot using [@BotFather](https://t.me/BotFather), add it to your destination group, and make sure it has permission to send messages.

Set the bot token as a Cloudflare Worker secret:

```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
```

When prompted, paste the bot token into the terminal. Do not put the token in `index.html`, `worker.js`, GitHub, or this README.

Set the destination Telegram group ID:

```bash
npx wrangler secret put TELEGRAM_CHAT_ID
```

When prompted, enter the Telegram group ID. Keep both values configured as Worker secrets.

## 4. Deploy the website

From the project folder, run:

```bash
npx wrangler deploy
```

Wrangler will deploy the Worker and the files in `public/` using the settings in `wrangler.jsonc`. The deployment output will show the `workers.dev` URL.

## 5. Test the form

1. Open the deployed URL.
2. Submit a test entry using non-sensitive test information.
3. Confirm that the message arrives in the configured Telegram group.
4. If it fails, check that the bot is in the group, can send messages, and that both Worker secrets are correct.

The frontend sends form submissions to `/api/submit`. The Worker validates the required fields and forwards the submission to Telegram.

## 6. Use a custom domain (optional)

You can attach a domain to the deployed Worker from the Cloudflare dashboard:

1. Open **Workers & Pages**.
2. Select the deployed `aiolearn-vip-plan` Worker.
3. Open **Settings** and find **Domains & Routes**.
4. Add the custom domain, for example `sharp.vip`, if the domain is managed and eligible for Cloudflare Workers custom domains.
5. Follow the DNS instructions shown by Cloudflare and wait for the domain checks to complete.

If `sharp.vip` is currently configured for GitHub Pages, review and replace the old DNS records only after confirming that you no longer need them for the GitHub Pages site. Do not delete unrelated email records such as MX records.

## Troubleshooting

- **`InvalidDNS` / DNS check failed:** Verify the domain's DNS records and make sure the domain is configured for the Cloudflare Worker, not pointed at an unrelated hosting service.
- **Telegram delivery fails:** Verify `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, bot group membership, and send-message permission.
- **The page loads but form submission fails:** Confirm that the Worker was deployed with the `worker.js` API handler and that the browser is submitting to `/api/submit`.
- **Wrangler is not found:** Run commands with `npx wrangler` from the project directory.

## Security notes

- Never commit the Telegram bot token.
- Use Cloudflare Worker secrets for credentials.
- Test with non-sensitive sample data before sharing the public form.
- Form submissions include personal contact information. Restrict access to the Telegram group and handle submitted data responsibly.
