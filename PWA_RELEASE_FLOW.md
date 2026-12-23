# YaToy PWA release flow

## 1. Develop locally

Run `pnpm dev` for normal React development. The service worker is disabled here so browser caches do not interfere with hot reload.

## 2. Validate the production build locally

Run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, and `pnpm build`. Then run `pnpm preview` and check the built app, manifest, routes, and offline app shell in the browser. Load the app once while online before testing offline.

## 3. Check on Android at a stable HTTPS test URL

Deploy the same `dist` build to one HTTPS preview environment, separate from the production URL. On Android Chrome:

1. Install YaToy from the preview URL and check its name, icon, and standalone launch.
2. Open `/login` and `/sign-up` once online, then disconnect and reopen them from the installed app.
3. Deploy a second build to that same URL without clearing browser storage or uninstalling the app. Check that the update notice appears; choose Later, then Update.

The test and production sites only need a static host. YaToy does not currently have an API backend, so there is no test database to configure.

## 4. Publish

After the preview checks pass, publish the approved commit to the production URL. Configure the host to serve the SPA entry point for app routes and avoid long lived caching for `index.html` and `sw.js`; hashed assets can use long lived immutable caching. Confirm `/login` loads on the production URL and check again after a later deployment that the installed app receives the update.

`vite preview` is only a local check of `dist`, not the production server. [Vite static deployment guide](https://vite.dev/guide/static-deploy).
