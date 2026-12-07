# Connect the consultation form

The website collects business enquiries only. There is no patient-note field, attachment, or clinical intake. Do not use this form for patient information.

## Server configuration

In the intended Vercel project, add these **server-side** environment variables for the environment you want to enable. Do not use a `VITE_` prefix, put them in GitHub, or expose them in browser code.

| Variable | Value |
| --- | --- |
| `CONTACT_WEBHOOK_URL` | Your private HTTPS **production n8n Webhook** URL. Its path must contain `/webhook/`. An MCP server URL and a test webhook will not work. |
| `CONTACT_WEBHOOK_SECRET` | A newly generated random secret of at least 32 characters. Store it privately in both systems. |
| `SITE_ORIGIN` | Optional exact HTTPS origin for a preview or additional domain. Several exact origins can be comma-separated. The apex and `www` versions of astraaiautomation.com are already allowed. No wildcard origins. |

Redeploy after changing the configuration. Keep Preview and Production settings separate. Localhost is accepted only with `NODE_ENV=development`; the Vite-only dev server does not run the Vercel function, so use `vercel dev` for end-to-end local checks.

## n8n receiving workflow

1. Create a **POST Webhook** trigger with Header Auth. Set the header name to `Authorization` and the credential value to `Bearer ` followed by the same private secret.
2. Publish the workflow and use its production webhook URL. Do not use an MCP endpoint.
3. Accept only `name`, `clinic`, `email`, `task`, `clinicType`, `consent`, `source`, `requestId`, and `submittedAt`. Treat the strings as untrusted data; use plain-text templates, not raw HTML or executable expressions derived from submissions.
4. Route the enquiry to your privately configured destination. Do not store that destination in this repository. Configure retention and execution-data access deliberately; avoid retaining successful execution payloads unnecessarily.
5. In the trigger, set **Respond** to **Using 'Respond to Webhook' node**. Place that response node after the delivery action. Return HTTP 200 JSON `{"accepted":true}` only after accepting the enquiry for delivery. Do not acknowledge success immediately on trigger if later delivery can fail.
6. Return a non-2xx error if delivery fails. Complete within eight seconds, or arrange a durable queue that accepts the enquiry within that window. The website sends once and does not retry automatically.

The request also carries `X-Astra-Timestamp` (Unix seconds) and `X-Astra-Signature`. The signature is `sha256=` followed by the hex HMAC-SHA256 of `timestamp + "." + rawJSONBody`, keyed with `CONTACT_WEBHOOK_SECRET`. If verifying it, preserve the exact raw body, compare signatures in constant time, and reject stale timestamps. Header Auth is required even when signature verification is added. A generated `requestId` is available for downstream deduplication.

## Behaviour and verification

- `GET /api/contact` returns only `{"available":true}` or `{"available":false}`. Availability means the server configuration is syntactically valid; it is not an upstream health check.
- Missing or invalid configuration returns HTTP 503 to POST. No request is forwarded.
- Requests must have an allowed `Origin`, JSON content type, at most 4 KB, explicit consent, and valid choices. Unrecognized fields and a filled honeypot are rejected.
- The server forwards only the approved fields. It does not forward IP addresses, user-agent strings, or referral URLs, and does not log submissions or upstream errors.
- A successful acknowledgement returns `{"ok":true}`. Non-2xx responses, redirects, and invalid acknowledgements return 502; timeouts return 504. Details of the upstream URL, destination, and errors are not exposed.
- A timeout means receipt could not be confirmed, not that delivery definitely failed. Preserve the user’s input and discourage immediate duplicate submissions.
- Verify with a synthetic business contact in the preview environment. Check actual receipt before enabling the production form. Do not test with patient data.
- The Origin check and honeypot are not a full anti-abuse system: non-browser clients can forge headers. Before promoting an enabled public form, configure an appropriate Vercel Firewall rate-limit rule for `/api/contact` and monitor operational counts without logging submitted content.

Run the deterministic local API tests with `node --test tests/contact.test.mjs`. Tests use reserved example addresses and mocked delivery; they do not contact a live webhook.

References: [Vercel Node.js functions](https://vercel.com/docs/functions/runtimes/node-js), [function duration](https://vercel.com/docs/functions/configuring-functions/duration), [n8n Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/), [Respond to Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook/).
