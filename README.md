# PeopleOS · Employee Management Dashboard

A responsive employee directory built with React, Redux Toolkit, React Router, and the Fetch API. Employee records are loaded from DummyJSON; added records are kept in the Redux store because DummyJSON simulates POST requests without persisting them.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production bundle, run `npm run build`.

## Routes

- `/employees` — searchable, filterable, sortable employee directory with pagination and a 60-second refresh indicator.
- `/employees/add` — validated form for creating an employee through the DummyJSON POST endpoint.

## State and architecture

`src/app/store.js` configures one employees reducer. `src/features/employees/employeeThunks.js` contains the async GET and POST actions, while `employeeSlice.js` tracks request status, errors, server records, session-created records, and the last successful refresh time. `src/services/employeeService.js` keeps HTTP details outside the UI.

Search, column filters, sorting, and pagination stay in `EmployeeList` because they describe the current view, not shared application data. The page derives its rows from Redux records and applies those local view controls with `useMemo`. The table and form are reusable components under `src/components` and `src/pages` respectively.

## Polling

The listing page dispatches its first GET when mounted, then starts one 60-second interval. A local in-flight request guard prevents overlapping polls. The interval is cleared and any active fetch is aborted when the listing page unmounts. The Add Employee route does not mount the listing page, so polling stops while adding a person. A successful response updates the employees and `lastRefreshed` timestamp in Redux; local search and filter state remains in the page and is reapplied to the new records.

## API behavior

- `GET https://dummyjson.com/users?limit=0` fetches the complete available sample directory.
- `POST https://dummyjson.com/users/add` submits a new employee.
- The POST endpoint returns a simulated employee but does not persist it remotely. The result is merged into `localEmployees` in Redux, so it appears in the directory without a reload and remains visible during later polls in this app session.

## Scaling to 100,000+ records

For a large real dataset, I would move search, column filters, sorting, and pagination to server query parameters and request one page at a time. The UI would debounce search input, cancel stale requests, and include the query and page in a cache key. The API should enforce stable indexed ordering, return a total or cursor, and validate filter fields. Cursor pagination is usually more predictable than large offsets as records change.

