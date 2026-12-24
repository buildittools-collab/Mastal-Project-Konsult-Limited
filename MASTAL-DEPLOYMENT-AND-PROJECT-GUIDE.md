# MASTAL Deployment and Project Guide


---

# Source: DEPLOY-MASTAL-PWA.md

# Mastal self-host deployment guide (Docker + your own server)

This package is intended for a server you control. It includes the Mastal public website, a React/TypeScript + Express/tRPC starter, MySQL, MinIO-compatible object storage, PWA manifest/service worker, supplied company logo and separate visitor/staff consent screens.

## 1. What you need
- A Linux VPS or physical server with a supported 64-bit Linux distribution.
- A domain name pointing to the server public IP (recommended for public access).
- Docker Engine and Docker Compose v2 installed.
- SSH access and firewall control.
- For a public PWA, HTTPS (Caddy can obtain and renew certificates automatically).

Suggested starting capacity: 2–4 vCPU, 4–8 GB RAM and SSD; size storage to your actual files, backups and growth. This is a starting estimate, not a guaranteed capacity.

## 2. Add your company logo
The supplied logo is included at `client/public/company-logo.jpg`; the existing website header/footer already contains the logo artwork and the PWA icons were generated from the supplied logo. If you replace it later, overwrite `company-logo.jpg` with your approved image (prefer a transparent PNG or high-quality square PNG), then rebuild/redeploy. Keep the filenames `icon-192.png`, `icon-512.png` and `icon-maskable-512.png` for the install icons, or regenerate them from the new logo.

## 3. Configure secrets
Extract the ZIP on the server and enter the project folder. Copy `.env.example` to `.env`. Generate unique long passwords; do not reuse your email, website or server password. Set at least:
- `MYSQL_PASSWORD` and `MYSQL_ROOT_PASSWORD`
- `S3_ACCESS_KEY` and `S3_SECRET_KEY`
- `DATABASE_URL=mysql://mastal:URL_ENCODED_PASSWORD@mysql:3306/mastal` (URL-encode special characters in the password)
- `S3_ENDPOINT=http://minio:9000` for the included local object store
- `APP_ORIGIN=https://your-domain.example`

Never upload `.env` to GitHub or share it publicly. Store a separate encrypted copy of recovery secrets.

## 4. Start the self-hosted services
From the project root:

```bash
cd deploy
docker compose --env-file ../.env up -d mysql minio
docker compose --env-file ../.env build app
docker compose --env-file ../.env run --rm app pnpm db:migrate
docker compose --env-file ../.env up -d app
docker compose --env-file ../.env ps
```

The app listens on port 3000 inside the deployment. Configure a reverse proxy and TLS in front of it. Do not expose MySQL port 3306 or MinIO administration port 9001 to the public internet. Allow SSH only from trusted IPs where possible.

## 5. HTTPS with Caddy (example)
Install Caddy on the host and create a Caddyfile, replacing the domain:

```caddy
your-domain.example {
    encode zstd gzip
    reverse_proxy 127.0.0.1:3000
}
```

Make sure the app port is bound only to localhost or otherwise protected by your firewall. Open ports 80 and 443 for certificate issuance and HTTPS. Check `https://your-domain.example/api/health`.

## 6. PWA installation
- Android/desktop: visit the HTTPS website and choose Install app / Add to Home Screen.
- iPhone/iPad: open the website in Safari, tap Share, then Add to Home Screen.
- The public shell and logo icons are cacheable; private portal and API data are deliberately excluded from offline caching.

## 7. Privacy and cookie consent
On first visit, visitors receive a visitor privacy/cookie notice and must acknowledge the notice before continuing. CEO/staff login is separately gated by staff privacy acknowledgement. The consent choices are stored in that browser's local storage, not in a central server database. Essential storage is always on; optional preferences, analytics and marketing are off by default. Analytics and advertising scripts are not included/configured in this package. If you add them, update the policy, implement consent enforcement before loading those scripts, and review legal requirements. The Cookie settings control lets the visitor reopen choices.

Before public launch, insert a monitored official privacy email address, confirm the effective date and data retention schedule, and have Nigerian privacy counsel review the notices and actual deployed data flows. The consent UI is a technical mechanism, not proof of NDPA compliance.

## 8. Important production boundary — read before real data
This is a deployable foundation, not a finished production HR/finance/social platform. The supplied HTML portal still contains browser-local prototype workflows and demo role/login behaviour. The backend starter still has its existing starter authentication integration; it is not yet a complete Mastal CEO/Staff/Shareholder identity system. Consent records are browser-local and do not prove identity or create an auditable server record. Do not use this build to store real payroll, bank, shareholder, identity or confidential project records until server-side authentication, RBAC, MFA, password recovery, secure APIs, audit logging, file access controls, backups and restore tests have been implemented and independently tested.

The included MinIO volume is not unlimited. Storage and backup capacity depend on disks or object storage you purchase and maintain. Set up off-server encrypted backups and test restores before production. The optional `deploy/002_social_offline.sql` migration is a schema foundation only; it does not implement a finished social network or offline sync.


---

# Source: README-MASTAL-SERVER.md

# Mastal Company Server — deployment foundation

This package extends the supplied React + TypeScript + Express + tRPC + Drizzle starter. It is a self-hostable foundation, not a claim that a server is already running or that unlimited storage is included.

## What is included

- Original Mastal starter application and its existing public website / portal work.
- MySQL 8 database service and persistent Docker volume.
- S3-compatible object storage service (MinIO for local/self-hosted testing); swap to a managed S3-compatible provider for scalable production capacity.
- PWA app-shell caching for public pages, plus an IndexedDB outbox helper for explicitly queued, non-sensitive offline drafts.
- Social workspace database migration: profiles, company posts, reactions, comments, groups, direct/group conversations, messages and sync receipts.
- Deployment templates, environment template and operating guide.

## Storage: capacity is not RAM

There is no honest way to bundle “thousands of GB” inside source code. Capacity comes from the disk/volume or object-storage plan selected at deployment. The included MinIO service stores objects in a Docker volume. For production, use a managed object-storage bucket with lifecycle policies, versioning, encryption, access controls and a separate backup destination. Start with a provider plan sized to the company's files and expand it as usage grows. Keep database backups separate from uploaded-object backups.

## Offline behaviour and limits

The service worker caches only the public app shell and public GET assets. It deliberately does not cache `/api/*`, authentication, private portal pages, staff records or company documents. `client/src/lib/offlineQueue.ts` provides a local IndexedDB outbox primitive for non-sensitive drafts. The full application still needs feature-by-feature integration: each editor must save drafts locally, show an offline indicator, resolve conflicts and send queued changes through an authenticated sync endpoint when online. Never queue passwords, session tokens, payroll, personal data or confidential documents in browser storage. Live calls, external social feeds, email delivery and cloud backups require connectivity.

## Social workspace scope

The migration creates data foundations for a company social network: staff profiles, company/department/group/private posts, media references, reactions, comments, groups, direct/group conversations and messages. It is not yet a complete consumer social-network product: production UI, moderation, reporting/blocking, notifications, media transcoding, realtime delivery, rate limits and API permission checks must be completed before staff launch. External share links can be shared manually; publishing to Facebook, Instagram, LinkedIn, TikTok, X, YouTube or WhatsApp requires each provider's approved API, app registration and user/company authorization. There is no universal API that safely posts to every network.

## Security and launch gates

The supplied starter uses its existing platform OAuth/session integration. It is not a finished Mastal HR identity system. Before real staff data is entered, implement company staff provisioning, explicit CEO/Staff/Shareholder roles and server-side permission checks on every endpoint, MFA, account recovery, session revocation, audit events, rate limiting, CSRF protections where applicable, upload scanning, encryption and tested restore procedures. Do not use demo role selectors or browser-only controls as security boundaries. Do not expose secrets in the frontend or commit `.env`.

The social migration is provided as SQL and must be applied after the starter's base users migration. Review all schema and migrations against the actual database before production.


## PWA deployment

See `DEPLOY-MASTAL-PWA.md` for the combined website/server/PWA deployment sequence, install instructions, and production limitations.


See `DEPLOY-MASTAL-PWA.md` for the complete self-hosting, company-logo, HTTPS, PWA and privacy/cookie-consent setup. This package remains a foundation and must not hold real sensitive company records until the listed server-side controls are implemented.


---

# Source: WEBSITE-AND-SERVER-BUNDLE.md

# Mastal combined website + server + PWA bundle

The public domain root serves the company website from `client/index.html`. The React application shell is available as the separate `client/react-app.html` entry. The project includes the React/TypeScript + Express/tRPC server starter, MySQL and MinIO Docker Compose services, PWA manifest/icons/service worker, offline page, and deployment documentation.

Start with `DEPLOY-MASTAL-PWA.md` and `docs/SELF-DEPLOY-GUIDE.md`. This is a deployable foundation, not a claim that all prototype workflows have production APIs or secure staff identity. Review `README-MASTAL-SERVER.md` and the security limitations before using real company data.


---

# Source: docs/SELF-DEPLOY-GUIDE.md

# Mastal — self-deployment guide

This guide assumes a Windows 10/11 computer for the first test deployment. The same Docker setup can later be moved to a Linux VPS or cloud server.

## 1. Install the tools

1. Install Docker Desktop for Windows and enable its WSL 2 backend.
2. Install Git (optional) and Node.js 22 LTS.
3. Restart Windows after installation and open PowerShell.
4. Check: `docker --version`, `docker compose version`, `node --version`.

## 2. Unzip and configure

1. Extract `Mastal_Company_Server_Deployable.zip` into a folder such as `C:\MastalServer`.
2. Open that folder in File Explorer. Copy `.env.example` to `.env`.
3. Open `.env` in a text editor. Replace every `CHANGE_ME` value with long, unique passwords. Do not share the file or upload it to public GitHub.
4. For the first local test, set `DATABASE_URL` to `mysql://mastal:YOUR_URL_ENCODED_PASSWORD@mysql:3306/mastal` and retain the Docker service names in the S3 settings (`http://minio:9000`). URL-encode special characters in database passwords.
5. Set `APP_ORIGIN` to `http://localhost:3000` for local testing only.

## 3. Start database and object storage

From PowerShell, change to the `deploy` directory inside the extracted project and run:

```powershell
docker compose up -d mysql minio
```

Check that both services are running:

```powershell
docker compose ps
```

## 4. Install, migrate and run the application

Open a second PowerShell window in the project root:

```powershell
corepack enable
pnpm install
pnpm db:migrate
pnpm dev
```

Open `http://localhost:3000`. This local test is not public on the internet. The current starter's database migration is only the starter's base schema. Apply `deploy/002_social_offline.sql` after confirming the base `users` table exists, using your database administrator tool or MySQL client.

For a containerized production-style test, configure `.env` and run from `deploy`:

```powershell
docker compose up -d --build
```

The Dockerfile uses the package's lockfiles; if the starter archive did not include a lockfile, run `pnpm install` in the project root to generate one before building.

## 5. Put it online safely

1. Buy a domain and a Linux VPS or use a reputable managed container host. Choose a region close to the staff who use the portal.
2. For the first live version, a practical starting point is 2–4 vCPU, 4–8 GB RAM, SSD storage for the app/database, and a separate object-storage bucket. Increase these based on measured usage. This is a starting estimate, not a guarantee.
3. Configure DNS A/AAAA records to the host. Put a reverse proxy such as Caddy or Nginx in front of the app and enable HTTPS certificates.
4. Set `APP_ORIGIN` to the real HTTPS domain. Set production database and S3-compatible object-storage credentials. Never expose MySQL or MinIO's administrative console to the public internet.
5. Use managed MySQL or a private database network, managed object storage, automated encrypted backups and a second backup location. Test restoring both database and object files.
6. Restrict inbound ports to HTTPS (443), and SSH only from your trusted IP/VPN. Enable OS security updates and monitoring.
7. Create real CEO and staff accounts only after server-side role enforcement, MFA and recovery are implemented and tested.

## 6. How to grow storage into multiple terabytes

The app code does not impose a fixed number of gigabytes. The storage provider or disk volume sets the actual limit. Configure a production S3-compatible bucket, point `S3_ENDPOINT`, `S3_BUCKET`, `S3_ACCESS_KEY` and `S3_SECRET_KEY` to it, and store uploaded objects there rather than on the app container. Increase the bucket plan/quota as needed. Keep database storage and media storage separate. Add lifecycle rules for old versions and retention policies only after company/legal requirements are known.

## 7. Offline use

Install the website as a PWA from a supported browser after the app is served over HTTPS. The current service worker caches the public shell only. Private portal offline access must be deliberately implemented per feature, with local encryption, device controls, expiry and conflict handling. Do not enable offline caching for HR, payroll, shareholder, identity or confidential project records by default.

## 8. Before real launch

- Complete CEO/Staff/Shareholder identity and role enforcement on the server.
- Add MFA, audit trails, password recovery, session revocation and security alerts.
- Add virus scanning and size/type limits to every file upload.
- Complete social moderation, privacy settings, blocking/reporting, notifications and realtime messaging.
- Connect AI, email and external social providers only after credentials and permissions are configured.
- Test load, backups, restore, disaster recovery and offline conflict resolution.

If a command fails, copy the full error message and resolve it before proceeding; do not skip failed migrations or security checks.


---

# Source: docs/SOCIAL-AND-OFFLINE-ROADMAP.md

# Mastal Share — product specification

Keep this workspace behind CEO/Staff sign-in. It is an internal company social network, not a public website section.

## Core social formats
- Staff profile, avatar, bio, department and work contact details.
- Feed posts: text, photo albums, video links, files, polls and announcements.
- Reactions, comments, replies, repost/share, bookmarks and mentions.
- Direct one-to-one messaging, group chats, project/department groups and broadcast channels.
- Stories/status updates with expiry controls; event pages and RSVP; company livestream links.
- Search, notification inbox, unread counts, accessibility controls and moderation tools.
- CEO/admin controls for community rules, group creation, content removal and audit history.
- Sharing external URLs to WhatsApp, LinkedIn, Facebook, Instagram, X, TikTok, YouTube and email. Native auto-publishing must be separately integrated with approved APIs.

## Required privacy rules
- Private messages are visible only to conversation members and authorized security administrators under documented policy.
- Group and company-wide posts must be clearly labelled before sending.
- Department/project visibility is checked on the server, not just hidden in the interface.
- Staff can report content; moderators can review, remove, restrict or appeal actions.
- Do not expose shareholder, HR, payroll or confidential project data in a social feed.

## Offline rules
- Cache public site shell and non-sensitive reference material only.
- Keep drafts in local storage/IndexedDB only when the user explicitly chooses to save them.
- Queue writes with unique idempotency IDs; show queued/synced/conflict states.
- On reconnect, authenticate, submit one change at a time, deduplicate by client ID, and ask the user to resolve conflicting edits.
- Never silently overwrite newer server data. Never queue secrets or highly sensitive records.


## File structure and consolidation

This package has been consolidated to 100 files. The five overlapping deployment and project guides were joined into this guide. Unreferenced source modules and unused UI primitives that were not imported by the active React entry were pruned; the active application dependency graph and server files were retained.

The company website is the root `client/index.html` entry. The previous React application shell is retained as `client/react-app.html`. The server bootstrap is `server/_core/server-entry.ts`.
