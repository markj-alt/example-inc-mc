# Getting Started

## NPM scripts
```shell
## Running locally
npm run dev                 # starts a dev server on port 5173

## Testing
npm run test                # Run all tests
npm run test -- filePattern # Run matching tests

## Code Quality
npm run lint                # Runs all lint:* commands
npm run format              # Formats code with prettier
```

## Environment variables

Environment variables which should be set in all environments are set in the 
root `.env` file. To make local changes you can create a `.env.local` file to
overwrite the current defaults. [Vite Docs](https://vite.dev/guide/env-and-mode.html)

# Tech Stack

This project uses the following tech stack:
- Build tool
  - Vite
- Testing
  - Vitest
  - React Testing Library
  - Nock (HTTP request mocking)
- Framework and UI tools
  - React
  - Mantine (component library)
  - React Icons
  - Tanstack Query (data fetching, caching and state management)
  - Tanstack Router
- Code Quality
  - ESLint
  - Prettier

# Testing

There are currently three broad testing categories in this app.

## Component testing

This involves rendering a component in as minimal an environment as possible.
To do so, we use React Testing Library and the `shallowRender` utility in 
`src/test/utils.tsx`. This utility sets up the required Providers for the app
and then mounts the component under test as the only child of that wrapper.

Examples: `src/components/access/UsersTable/UsersTable.spec.tsx`

## Hook testing

This category is for testing any custom hook logic we introduce. It is possible
to use `renderHook` from React Testing Library for this purpose, but if the hook
relies on providers you may need to create a minimal testing component which uses
the hook, and render it with `shallowRender`.

Examples: `src/hooks/useHasPermission.spec.ts`

## Full page testing

For page-level tests which rely on rendering the full app or which need the 
full route tree, there is another test utility called `fullAppRender` which
accepts an `initialRoute` param. This utility will mount the full app and then
rely on the router to navigate to the route under test.

Examples: `src/pages/access/users/-users-page.spec.tsx`

# Permissions

This project uses a basic permissions schema to assign users permitted operations on various resource types. The default mock permissions are defined in `src/api/permissions.ts`. These permissions allow users to view all placeholder routes, as well as simulate creating, updating and deleting users.

To test alternate scenarios, just comment out or add new permissions to the mocked list.

# Next steps

Some next steps to improve on the baseline established here:

- Create a Storybook
  - Setup component level Stories
  - Setup page-level stories with mocked data using `msw`
- Visual Regression Testing
  - Take the suite of Storybook tests and introduce visual regression testing to catch UI regressions and reduce the amount of pure UI code needed in unit tests
- E2E tests
  - Introduce Playwright and establish a pattern to test critical path workflows at an E2E level
- CICD config
  - All these tests are great. Let's actually check the results and keep failing code out of `main`
- A nicer read-only details view. The disabled form is not a great experience.
- Implement form validation - right now it accepts anything, both at a UI and API level