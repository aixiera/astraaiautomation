# Publish Astra AI Automation

Domain: `astraaiautomation.com`

## What connects to what

Your code lives in GitHub. Vercel builds and hosts the website. Namecheap keeps the domain registration and points visitors to Vercel through DNS. You do not need to transfer the domain or buy Namecheap web hosting for this setup.

## GitHub and Vercel

1. Create the new `astraaiautomation` repository in the intended GitHub account. Keep it private initially.
2. Commit the source and lockfile. Exclude `.env*`, `.private`, `node_modules`, `.vercel`, test artifacts, and local tools. An explicitly safe `.env.example` with variable names only may be committed.
3. In the intended Vercel team, choose **Add New → Project → Import Git Repository**. Grant Vercel access to this repository if it is not listed.
4. Select the actual framework and build settings from `package.json`. For the planned Vite app: build `npm run build`, output directory `dist`, repository root as root directory.
5. Deploy, check the generated `vercel.app` URL, then test the mobile layout, navigation, calculator, and consultation flow. A working page is not proof that email delivery is connected.
6. Subsequent pushes to the configured production branch trigger production builds. Use a separate branch for preview changes.

On this Windows machine use `npm.cmd` / `npx.cmd`; PowerShell blocks `npm.ps1` under the current execution policy. Node 24.16.0 and npm 11.13.0 were available during setup. GitHub CLI and Vercel CLI were not found on PATH. The connected Vercel tool can create the project and deployment; the connected GitHub tool has no repository-creation operation, so creating a repository needs the signed-in GitHub website or an authenticated CLI.

## Connect Namecheap

1. In the intended Vercel project, open **Settings → Domains → Add Existing**. Add `astraaiautomation.com` and `www.astraaiautomation.com`.
2. Choose one primary hostname and redirect the other to it in Vercel. Copy the **exact DNS records shown for this project**. Vercel can assign a project-specific CNAME; do not copy an IP or CNAME from an old tutorial.
3. In Namecheap, open **Domain List → Manage** beside `astraaiautomation.com`. Confirm where DNS is hosted. If Namecheap BasicDNS/PremiumDNS/FreeDNS is authoritative, open **Advanced DNS → Host Records**. If another provider is authoritative, make the records there instead.
4. Set only the website records below, replacing conflicting parking or redirect records for the same host after checking them. Keep existing MX, SPF, DKIM, DMARC, and other service-verification records.

| Type | Host in Namecheap | Value | TTL |
|---|---|---|---|
| A | `@` | Exact IPv4 address shown by Vercel for the apex | Automatic |
| CNAME | `www` | Exact hostname shown by Vercel for this project | Automatic |
| TXT, if requested | Exact host specified by Vercel | Exact verification value supplied by Vercel | Automatic |

5. Save each record. Return to Vercel and recheck until the domains show a valid configuration and HTTPS works. DNS caches can delay the change.
6. Test both `https://astraaiautomation.com` and `https://www.astraaiautomation.com`; one should redirect to the chosen primary hostname. Check that any existing domain email still works.

The A/CNAME values above are intentionally not invented. Record them here once Vercel has returned the actual project requirements. Keeping existing nameservers avoids a whole-zone migration. Do not change nameservers merely to connect the website.

## Before collecting inquiries

- Confirm the business identity, privacy contact, and service terms shown on the site.
- The browser submits to `/api/contact`. Configure `CONTACT_WEBHOOK_URL` and `CONTACT_WEBHOOK_SECRET` as server-side environment variables in the intended Vercel project. Do not prefix them with `VITE_`, put values in the repository, or expose the recipient email in client code.
- Configure the destination mailbox privately inside the n8n workflow. The local n8n MCP connection is an agent integration, not the public form's delivery endpoint.
- Redeploy after adding environment variables, then test an inquiry end to end. When delivery is unconfigured or fails, the form must report that it was not sent rather than display success.
- Keep patient information out of the public business inquiry form. This prototype is not a patient portal.
- Keep the prototype's illustrative examples distinct from measured customer results.

## Official references

- [Vercel: add a custom domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
- [Vercel: working with domains](https://vercel.com/docs/domains/working-with-domains)
- [Namecheap: create an A record](https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/)
- [Namecheap: create a CNAME record](https://www.namecheap.com/support/knowledgebase/article.aspx/9646/2237/how-to-create-a-cname-record-for-your-domain/)

Researched December 6, 2026. UI labels may change; use the actual Vercel project values when connecting DNS.
