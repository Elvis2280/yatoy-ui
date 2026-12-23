# YaToy mobile web

## Development and verification

- This is one package. Use the pinned `pnpm@10.28.2` from the repo root and run `pnpm dev` for local development.
- Use the project's existing stack. Use `pnpm install --frozen-lockfile` to restore existing dependencies. Get explicit user approval before adding or updating packages, executing temporary packages with `pnpm dlx` or `npx`, or running generators that install packages. Check the existing libraries and shared components first.
- Before changing code, inspect the owning feature, nearby implementations, and existing primitives, types, helpers, schemas, and constants.
- Run `pnpm format:check`, `pnpm lint`, and `pnpm typecheck` before pushing. Use `pnpm exec prettier --check <file>` for Markdown and `pnpm exec eslint <file>` for focused code checks. Run relevant tests when available. YaToy has no configured test runner, so verify affected flows directly and report what you checked.
- Use a browser viewport of 480 CSS pixels or less. `App.tsx` wraps every route in `MobileViewportGuard`, which replaces the app with a mobile-only notice on wider viewports.
- Verify PWA changes with `pnpm build` followed by `pnpm preview`; the service worker only registers in production builds. Load the preview once online before testing offline. See `PWA_RELEASE_FLOW.md` for install, update, and static-host checks.

## Architecture

- `src/main.tsx` mounts the query and router providers. Declare TanStack Router routes in `src/router.tsx` and keep route pages in the owning feature. `/` redirects to `/login`, and signup lives at `/sign-up`.
- Organize code by feature. Apply Atomic Design through composition. Keep reusable primitives in `src/components/ui/`, shared layout in `src/components/layout/`, and build feature components and pages from those pieces. Keep feature components, pages, hooks, and validation under `src/features/<feature>/`.
- Apply SOLID through focused responsibilities, composition, and explicit inputs. Reuse existing implementations. Extract a pure helper or schema when two callers share the same behavior, and preserve their contracts. Keep unrelated behaviors in focused functions and keep feature-only helpers with their feature.
- Put each shared immutable application value in a named export under `src/constants/` once it serves the same purpose in two or more places. This includes messages, regex patterns, labels, options, and defaults. Shared validation behavior belongs in a Yup schema or a pure helper. Keep environment-specific values in environment configuration, endpoint paths in `src/lib/axios/`, and query keys in feature query code.
- Use strict TypeScript and descriptive names. Narrow unknown inputs and fix type errors at the source. Keep reusable API and domain contracts under `src/types/`, grouped by service. Use distinct request and response types when their payloads differ.
- Use TanStack Table for tables with features such as filtering, sorting, or pagination. Keep static tables simple.

## API and server state

- Give every API operation one reusable hook under `src/features/<feature>/hooks/`, such as `useLogin`, `useLogout`, `useUsers`, or `useCreateUser`. Use TanStack Query for reads (`useQuery`) and writes (`useMutation`). Call the service's Axios instance directly from the hook's query or mutation function. The hook owns data mapping, request status, errors, and cache updates or invalidation. Extract pure transformations when they need independent reuse or tests.
- Configure one named Axios instance per API service in `src/lib/axios/`. Reuse the instance across its endpoints, such as login and logout through `authApiClient`. Define endpoint paths in `src/lib/axios/endpoints.ts`. Share base configuration, headers, timeouts, and interceptors where applicable, and read base URLs from the environment. Use the actual backend contract when integrating an endpoint. The current `VITE_API_BASE_URL` fallback is a placeholder.
- Components render hook results and handle UI events and local UI state. The operation hook exposes the data, actions, and status the component needs. Keep network calls, server-data transformations, and query configuration outside components.
- Use TanStack Query as the source of truth for server data. Keep client state in the component or nearest common parent when possible. Use Zustand under `src/context/<feature>/` for client state shared by distant components within one feature. Reserve `useAppStore` in `src/context/global/app.store.ts` for app-wide client state, such as theme or app-wide session UI. Choose the scope by who needs the value, regardless of the number of fields. Subscribe only to the fields or actions each consumer needs.

## Forms, errors, and request states

- Use React Hook Form and Yup with `@hookform/resolvers/yup`, following `src/features/auth/validation/auth.schemas.ts`. Validate request inputs before sending them. Normalize only when the API contract calls for it, such as trimming an email address. Keep passwords and other exact-match fields verbatim. Server-side validation remains authoritative.
- Reuse shared Axios error parsing. Convert failures into safe, actionable messages. Show client and server field errors beside the corresponding input and associate each message with its control. Use the shared toast mechanism once for a general failure of a user-triggered action, such as a network error when saving. Show initial data-load failures in the affected view with a recovery action when appropriate. Keep internal errors and raw response details out of user-facing copy.
- Handle initial loading, background refresh, errors, empty results, success, and pending mutations as applicable. Prefer a shared skeleton that matches the expected layout for initial loads. Use a shared spinner when the layout is unknown or a compact action needs feedback. Keep existing data visible during a background refresh.
- Disable the triggering submit or action while its mutation is pending. Block repeat submissions through any other paths to the same handler, including keyboard submission, where applicable. Retry a write only when the operation is safe to repeat.

## UI and React

- Read `DESIGN.md` before changing UI. Use the Tailwind tokens in `src/index.css`, reuse shared shadcn components, and adapt generated shadcn styling and interaction states to YaToy. Check mobile layout, keyboard navigation, focus, and relevant UI states.
- When designing or generating UI, use `ui-taste` and `frontend-design` for design and implementation. Use `web-design-guidelines` to review the result. Follow `DESIGN.md` if skill guidance conflicts. If a skill is unavailable, report it and continue with the project's design system and existing components.
- Derive display values from props or state during render and run user-triggered work in event handlers. Use `useEffect` for synchronization with external systems, such as browser subscriptions, and clean up subscriptions when applicable.
- Use Tailwind and CSS for visual states such as hover, focus, and responsive layout. When a value controls JSX, classes, styles, or accessibility attributes, derive it from local state, props, or a subscribed store value. Use refs for DOM focus, measurements, imperative integrations, timers, or mutable values outside render. Avoid using refs to keep JSX or class changes in sync.
- Keep state close to the components that read it. Use `useMemo` or `useCallback` when a costly calculation or a consumer that depends on a stable reference justifies it. Measure suspected render bottlenecks before adding memoization for performance.

## Branches and pull requests

- When starting a feature or fix, reuse the task branch if one exists. Otherwise, run `git fetch origin` and use `git switch -c` to create a short-lived branch from the remote default branch. Use `feat/<name>` or `fix/<name>` and preserve existing work.
- When I explicitly ask you to create a PR, review the diff and run the verification required by this file. Commit only task-related changes and push the task branch with `git push -u origin HEAD`.
- Reuse an existing open PR for the branch. Otherwise, open a draft PR against the intended base branch with `gh pr create --draft`. Include what changed, which checks passed, and anything you could not verify. Return the PR URL.
- Publishing a branch or opening a PR requires my explicit request. Merging requires separate authorization.
