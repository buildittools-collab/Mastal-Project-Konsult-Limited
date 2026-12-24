# MASTAL PROJECT KONSULT LIMITED

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/server-entry.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.


## Deployment landing page

The root deployment preview is `client/index.html` (the MASTAL company website). Vite builds it as the public `/index.html`. The former React shell is retained separately as `client/react-app.html` and is built to `/react-app.html`. The Express/Vite server bootstrap is `server/_core/server-entry.ts`.

## Videos and advertisements

The CEO/staff workspace includes **Videos & advertisements**. The current form previews selected media in the same browser session; it does not upload files to server storage or publish them to other visitors. Before production publishing, connect authenticated server-side media storage, access checks, validation, and moderation/approval.
