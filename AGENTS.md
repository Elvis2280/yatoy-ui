# AGENTS.md

## Purpose

This file defines the architectural, styling, state-management, and code-quality rules that AI agents must follow when working on this frontend project.

These rules are project constraints, not suggestions.

Before creating or modifying code, inspect the existing implementation and follow established patterns whenever they are compatible with this document.

---

# 1. Technology Stack

Use the following libraries as the default project stack:

- **React**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Zustand**
- **TanStack Query**
- **TanStack Table**
- **Axios**
- **ESLint**
- **Prettier**

Do not introduce alternative libraries for responsibilities already covered by this stack unless explicitly requested.

Examples:

- Do not introduce Redux when Zustand is already used.
- Do not introduce another HTTP client when Axios is already used.
- Do not introduce another server-state library when TanStack Query is already used.
- Do not introduce another table library when TanStack Table satisfies the requirement.
- Do not introduce another styling system when Tailwind is the established styling solution.

---

# 2. Design System

`DESIGN.md` is the source of truth for the visual language of the application.

Before creating or substantially modifying UI, read and follow `DESIGN.md`.

It defines rules such as:

- colors
- typography
- spacing
- radius
- borders
- shadows
- density
- component appearance
- layout
- visual hierarchy
- responsive behavior
- interaction patterns

Do not invent a separate visual language for individual features.

## UI implementation

Use:

- Tailwind CSS for styling
- shadcn/ui as the primary component foundation

Prefer existing shadcn/ui components over recreating common primitives manually.

Examples include:

- Button
- Input
- Select
- Dialog
- Dropdown
- Sheet
- Tabs
- Tooltip
- Card
- Table
- Form primitives

However, shadcn/ui defaults are **not automatically considered compliant with this application's design system**.

Whenever a shadcn component is generated or added:

1. Inspect its default styling.
2. Compare it against `DESIGN.md`.
3. Modify its Tailwind classes, variants, spacing, typography, radius, colors, borders, states, and other visual properties as necessary.
4. Ensure the resulting component follows the application's design system.

Once generated, shadcn components are considered part of this codebase and may be modified.

Do not preserve default shadcn styling when it conflicts with `DESIGN.md`.

---

# 3. Project Architecture

Use a **feature-based folder structure**.

Code that belongs to a specific business capability should live inside that feature rather than being organized globally by technical type.

Example:

```text
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── ...
│   │
│   ├── users/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── ...
│   │
│   └── ...
│
├── components/
│   └── ui/
│
├── hooks/
├── types/
├── constants/
├── lib/
├── context/
└── ...
```

Feature-specific code should remain inside its feature whenever possible.

Shared code should only be promoted to a global/shared folder when it is genuinely reused across features.

Avoid creating abstractions in anticipation of future reuse.

---

# 4. Types

The `types/` directory is responsible for application-wide API and domain type definitions.

Organize types by service/domain.

Example:

```text
types/
├── auth/
│   ├── login.ts
│   ├── logout.ts
│   ├── change-password.ts
│   └── index.ts
│
├── users/
│   ├── user.ts
│   ├── create-user.ts
│   └── update-user.ts
│
└── ...
```

Types should clearly distinguish between data sent to an API and data received from an API when those structures differ.

Prefer naming such as:

```ts
LoginRequest
LoginResponse

CreateUserRequest
CreateUserResponse

ChangePasswordRequest
ChangePasswordResponse
```

Do not use `any` to bypass proper typing.

Prefer explicit domain types and API contracts.

Reuse existing types before introducing duplicates.

---

# 5. Constants

The `constants/` directory contains immutable application values.

Examples:

- select options
- language options
- supported locales
- route names
- status options
- role definitions
- configuration values that are static at runtime
- reusable labels or mappings
- table configuration values when appropriate

Example:

```text
constants/
├── languages.ts
├── routes.ts
├── roles.ts
├── status-options.ts
└── ...
```

Do not scatter repeated immutable values throughout components.

If a value represents configuration that varies by environment, use environment configuration instead of application constants.

---

# 6. Lib

The `lib/` directory contains infrastructure and setup for external libraries and shared technical utilities.

Examples:

```text
lib/
├── axios/
│   ├── client.ts
│   ├── endpoints.ts
│   ├── interceptors.ts
│   └── index.ts
│
├── query-client.ts
├── utils.ts
└── ...
```

## Axios

Axios must be configured centrally.

Do not repeatedly define:

- base URLs
- shared headers
- authentication handling
- interceptors
- common request configuration

inside individual components or hooks.

Create a reusable Axios client.

Example responsibility:

```ts
const apiClient = axios.create({
  baseURL: API_URL,
})
```

Endpoint definitions should also be centralized when doing so prevents repeated string literals.

Example:

```ts
export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    changePassword: '/auth/change-password',
  },
  users: {
    root: '/users',
  },
} as const
```

Avoid repeating endpoint strings throughout the project.

---

# 7. Server State — TanStack Query

TanStack Query is the primary mechanism for managing **server state**.

Server state includes data that:

- comes from an API
- can become stale
- needs fetching
- needs caching
- needs refetching
- can be invalidated
- can be mutated remotely

Use:

- `useQuery`
- `useMutation`
- query invalidation
- query keys
- caching
- loading states
- error states

through TanStack Query.

Do **not** copy API response data into Zustand simply to make it globally accessible.

Bad:

```text
API
 ↓
TanStack Query
 ↓
copy response
 ↓
Zustand
 ↓
component
```

Preferred:

```text
API
 ↓
TanStack Query
 ↓
component
```

Zustand and TanStack Query solve different problems and should not duplicate responsibility.

---

# 8. Client State — Zustand

Zustand is the primary state-management solution for shared **client-side state**.

Examples:

- UI preferences
- multi-step form progress
- selected workspace
- temporary application state
- sidebar state when globally relevant
- cross-component client state
- state that must survive component boundaries but does not originate from the server

Stores should live under `context/`.

Example:

```text
context/
├── global/
│   └── app.store.ts
│
├── auth/
│   └── auth.store.ts
│
├── users/
│   └── users.store.ts
│
└── ...
```

There may be:

- global application stores
- feature-specific stores

Before creating a Zustand store, determine whether the state actually needs to be global.

Prefer local React state when state only belongs to one component or a small local component tree.

Use this hierarchy:

```text
local UI state
    ↓
React useState

shared client state
    ↓
Zustand

server/API state
    ↓
TanStack Query
```

Avoid storing the same state in multiple systems.

---

# 9. Hooks

Custom hooks encapsulate feature behavior and orchestration.

Hooks should be organized by feature/domain.

Examples:

```text
features/
├── auth/
│   └── hooks/
│       ├── use-login.ts
│       ├── use-logout.ts
│       ├── use-change-password.ts
│       └── ...
│
└── users/
    └── hooks/
        ├── use-users.ts
        ├── use-user.ts
        ├── use-create-user.ts
        └── ...
```

Hooks may coordinate:

- TanStack Query
- mutations
- API service functions
- loading states
- error handling
- cache invalidation
- notifications
- feature-specific behavior

Components should not contain large amounts of request-management logic.

Prefer:

```tsx
const { login, isPending, error } = useLogin()
```

over embedding Axios calls, mutation configuration, error handling, and cache logic directly inside the component.

---

# 10. API Services

Raw Axios requests should be separated from UI components.

Feature services should describe communication with the API.

Example:

```text
features/
└── auth/
    ├── services/
    │   └── auth.service.ts
    │
    └── hooks/
        └── use-login.ts
```

Example responsibility:

```ts
export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>(
    API_ENDPOINTS.auth.login,
    payload,
  )

  return data
}
```

The corresponding hook handles TanStack Query behavior:

```ts
export function useLogin() {
  return useMutation({
    mutationFn: login,
  })
}
```

Maintain this separation:

```text
Component
    ↓
Custom Hook
    ↓
TanStack Query
    ↓
Service
    ↓
Axios Client
    ↓
API
```

Avoid:

```text
Component
    ↓
axios.post(...)
```

unless there is an exceptional reason.

---

# 11. TanStack Table

Use TanStack Table for non-trivial data tables.

Table definitions should not make page components excessively large.

When appropriate, separate:

- column definitions
- filters
- sorting logic
- pagination logic
- reusable cell components
- table toolbar
- table actions

Example:

```text
features/users/
├── components/
│   └── users-table/
│       ├── users-table.tsx
│       ├── columns.tsx
│       ├── table-toolbar.tsx
│       └── cells/
└── ...
```

Avoid introducing TanStack Table for simple static layouts where a normal HTML table is sufficient.

---

# 12. Components

Components should have clear responsibilities.

Prefer composition over large monolithic components.

A component should primarily be responsible for rendering and interaction.

Business logic, API orchestration, and complex state management should normally live outside the component.

Prefer:

```text
Page
 ├── FeatureHeader
 ├── Filters
 ├── DataTable
 └── Pagination
```

over one large component containing the entire feature implementation.

Do not split components purely to reduce line count.

Extract a component when doing so creates a meaningful reusable or isolated responsibility.

---

# 13. Styling Rules

Use Tailwind CSS.

Avoid:

- inline styles unless technically necessary
- CSS modules unless explicitly required
- styled-components
- emotion
- introducing another styling framework

Follow `DESIGN.md` for all visual decisions.

Prefer design tokens or established Tailwind theme values instead of arbitrary values.

Avoid excessive arbitrary classes such as:

```text
mt-[13px]
w-[437px]
rounded-[11px]
```

unless the design system specifically requires them.

Prefer consistent values from the design system.

Responsive behavior must be considered when creating new UI.

Do not treat desktop layout as the only target unless the feature is explicitly desktop-only.

---

# 14. shadcn/ui Rules

Before creating a custom primitive, check whether shadcn/ui already provides an appropriate component.

When adding a shadcn component:

1. Generate or add the component.
2. Treat the generated source as application-owned code.
3. Compare it with `DESIGN.md`.
4. Adapt it to the project's design tokens and visual standards.
5. Ensure all component states follow the design system.

Check states such as:

- default
- hover
- active
- focus
- disabled
- loading
- error
- selected

Do not create inconsistent local variants when the variant belongs in the shared component.

For example, if the application's buttons consistently need a different radius, update the shared Button component rather than overriding the radius on every usage.

---

# 15. Error Handling

API errors should be handled consistently.

Do not independently invent error-handling patterns for each page.

Prefer centralized parsing of Axios/API errors where possible, with feature hooks responsible for exposing meaningful states to the UI.

User-facing errors should be understandable and actionable.

Do not display raw backend exceptions or stack traces to users.

---

# 16. Loading and Empty States

Every asynchronous feature should consider:

- initial loading
- background refetching
- error
- empty data
- successful data
- mutation/loading state

Do not implement only the success state.

Loading, empty, and error UI must also follow `DESIGN.md`.

---

# 17. Naming

Use descriptive names.

Prefer:

```ts
useUsers()
useCreateUser()
useLogin()

UserTable
UserForm
LoginForm

LoginRequest
LoginResponse
```

Avoid vague names such as:

```ts
useData()
handleStuff()
Component1
ApiType
CommonData
```

Boolean variables should communicate their state clearly.

Prefer:

```ts
isLoading
isAuthenticated
hasPermission
canEdit
```

---

# 18. Code Quality

Use TypeScript strictly.

Do not use `any` simply to make an error disappear.

Avoid:

- duplicated logic
- duplicated API URLs
- unnecessary abstractions
- premature generalization
- oversized components
- hidden side effects
- unnecessary global state
- duplicated server state
- unused dependencies

Prefer simple, explicit implementations.

Follow existing project patterns when they are compatible with this architecture.

---

# 19. ESLint and Prettier

ESLint and Prettier are mandatory.

All changed code must conform to both before it is considered complete.

Before pushing changes to Git, run the project's configured validation commands.

At minimum validate:

```text
lint
format
type checking
```

and tests when the project contains tests relevant to the changes.

Use the scripts defined in `package.json` rather than assuming a particular package manager command.

For example, if available:

```bash
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
```

Do not push code with known linting, formatting, TypeScript, or relevant test failures.

Do not disable ESLint rules merely to silence an error unless there is a justified architectural reason.

Do not use:

```ts
// eslint-disable
```

as the default solution.

Fix the underlying issue whenever possible.

---

# 20. Git Validation

Before any push, ensure the project passes its configured quality checks.

When Git hooks are configured, preserve them.

Recommended validation pipeline:

```text
Prettier
   ↓
ESLint
   ↓
TypeScript
   ↓
Tests
   ↓
Git push
```

If a validation step fails because of changes introduced by the current work, fix it before considering the task complete.

Do not silently ignore failures.

---

# 21. Before Implementing a Feature

Before writing code:

1. Understand the requested behavior.
2. Inspect the relevant existing feature.
3. Inspect existing components that may already solve part of the problem.
4. Inspect existing types.
5. Inspect existing API services and endpoints.
6. Inspect existing hooks.
7. Inspect relevant Zustand stores.
8. Read `DESIGN.md` when UI is involved.
9. Reuse established patterns where appropriate.
10. Avoid creating duplicate abstractions.

---

# 22. Implementation Decision Guide

Use the following decision model.

## Where should state live?

```text
Does the state come from the server?
        │
       YES
        ↓
TanStack Query

        NO
        │
        ↓

Is it shared across distant components/features?
        │
       YES
        ↓
Zustand

        NO
        ↓
Local React state
```

## Where should API logic live?

```text
Component
    ↓
Feature Hook
    ↓
TanStack Query
    ↓
Feature Service
    ↓
Axios Client
```

## Where should code live?

```text
Used only by one feature
        ↓
features/<feature>/

Genuinely reusable across features
        ↓
shared/global folder
```

## How should UI be created?

```text
DESIGN.md
    ↓
Existing shared component?
    │
    ├── YES → reuse it
    │
    └── NO
         ↓
shadcn component available?
    │
    ├── YES → add + adapt to DESIGN.md
    │
    └── NO → create custom component
```

---

# 23. Definition of Done

A task is not complete merely because the happy path renders.

Before considering a task complete, verify:

- [ ] The requested behavior works.
- [ ] The feature follows the feature-based architecture.
- [ ] Existing abstractions were reused where appropriate.
- [ ] API calls use the shared Axios infrastructure.
- [ ] TanStack Query manages server state.
- [ ] Zustand is only used when shared client state is necessary.
- [ ] Types are explicit and reusable.
- [ ] UI follows `DESIGN.md`.
- [ ] Existing shadcn components are reused where appropriate.
- [ ] Newly generated shadcn components were adapted to the design system.
- [ ] Loading states are handled.
- [ ] Error states are handled.
- [ ] Empty states are handled when applicable.
- [ ] Responsive behavior was considered.
- [ ] No unnecessary dependencies were introduced.
- [ ] No unnecessary `any` types were introduced.
- [ ] ESLint passes.
- [ ] Prettier validation passes.
- [ ] TypeScript validation passes.
- [ ] Relevant tests pass.

---

# 24. Core Principles

When uncertain, follow these principles:

**Feature ownership over technical-layer organization.**

**TanStack Query for server state; Zustand for shared client state.**

**Components render; hooks orchestrate; services communicate with APIs.**

**Centralize infrastructure, not business logic.**

**Reuse before abstracting.**

**Use shadcn/ui as a foundation, not as the final visual design.**

**`DESIGN.md` is the source of truth for visual decisions.**

**Generated code must meet the same quality standards as handwritten code.**

**A feature is not finished until linting, formatting, typing, and relevant tests pass.**
