# ArcVault AI Intake Pipeline — Sample Runner

## Overview

This project sends structured sample inputs to an n8n webhook so you can test an AI triage workflow with consistent, repeatable payloads.

## Project Structure

- `scripts/` contains the Node.js runner that reads sample data and sends each request to the configured webhook.
- `data/` stores editable JSON test cases so samples can be updated or extended without touching the script logic.
- `.env` holds local configuration such as the target `WEBHOOK_URL`.
- `package.json` defines the runnable project script and Node.js version expectation.

```text
project-root/
  scripts/
    send_samples.js
  data/
    samples.json
  .env.example
  package.json
  README.md
```

## Setup

1. Clone the repository.
2. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

3. Set `WEBHOOK_URL` in `.env`.
4. Use Node.js 18 or newer.

## How to Get Webhook URL

In the n8n Webhook node:

- Use the Test URL for local or manual execution while developing the workflow.
- Use the Production URL after the workflow has been published.

## Run

```bash
npm run send
```

Or run the script directly:

```bash
node scripts/send_samples.js
```

## Expected Behavior

- Sends 5 requests to the configured webhook.
- Each request triggers the n8n workflow.
- Results appear in Google Sheets or whatever output destination your workflow is configured to use.

## Notes

- The workflow must be active when using the production webhook endpoint.
- Node.js 18 or newer is required.
- Adding more test cases is as simple as editing `data/samples.json`.
