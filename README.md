# Aditi Nair | Interactive Sales Dashboard

A responsive sales dashboard built using React 18 and Vite 5. It displays transaction metrics and provides transaction search, status filtering, and date sorting using bundled mock API data.

## 1. Features

- Responsive sales summary cards.
- Paid revenue, total transactions, paid orders, and pending orders.
- Transaction table with ID, date, product, quantity, amount, and status.
- Case-insensitive search by transaction ID or product.
- Status filtering: All, Paid, Pending, and Refunded.
- Newest-first and oldest-first date sorting.
- Combined search and status filtering.
- Loading, empty, error, and retry states.
- Accessible input labels, semantic table headers, and visible keyboard focus.
- Deployment-relative API paths using Vite's `BASE_URL`.

## 2. Technology Stack

- React: 18.3.1
- React DOM: 18.3.1
- Vite: 5.4.21
- JavaScript (ES Modules)
- CSS Modules

## 3. Project Setup

### Prerequisites

- Node.js 20 or 22
- npm

### Installation

Open a terminal in the project folder and run:

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

The production output is generated in the `dist` directory.

## 4. Project Structure

```text
REACT_STARTER/
├── public/
│   ├── api/
│   │   ├── transactions.json
│   │   ├── empty.json
│   │   └── malformed.json
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.module.css
│   │   ├── SummaryCard.jsx
│   │   ├── SummaryCard.module.css
│   │   ├── TransactionToolbar.jsx
│   │   ├── TransactionToolbar.module.css
│   │   ├── TransactionTable.jsx
│   │   └── TransactionTable.module.css
│   ├── hooks/
│   │   └── useTransactions.js
│   ├── services/
│   │   └── transactionsApi.js
│   ├── App.jsx
│   ├── App.module.css
│   ├── base.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 5. Component Structure and Props

### App.jsx

Main dashboard component.

Responsibilities:
- Fetches transaction data using `useTransactions`.
- Calculates summary metrics from the complete dataset.
- Manages search, status filter, and sorting state.
- Derives filtered and sorted transactions.
- Displays loading, error, and transaction states.

Props: None.

### Header.jsx

Displays the dashboard logo and brand name.

Props: None.

### SummaryCard.jsx

Displays an individual sales metric.

| Prop | Description |
|---|---|
| title | Metric title |
| value | Metric value |
| description | Supporting description |

### TransactionToolbar.jsx

Provides transaction search, status filtering, and date sorting.

| Prop | Description |
|---|---|
| search | Current search text |
| setSearch | Updates search text |
| status | Selected transaction status |
| setStatus | Updates selected status |
| sort | Current sorting direction |
| setSort | Updates sorting direction |

### TransactionTable.jsx

Displays filtered transactions in a semantic table and shows an empty message when no records match.

| Prop | Description |
|---|---|
| transactions | Array of transaction records to display |

### useTransactions.js

Custom React hook responsible for:
- Fetching transaction data on initial render.
- Managing loading and error states.
- Exposing a retry function.
- Returning transactions, loading, error, and retry.

Props: None.

### transactionsApi.js

Contains the `fetchTransactions()` API function.

Responsibilities:
- Fetches transaction JSON.
- Checks HTTP response status.
- Validates the response schema.
- Returns the transactions array.
- Throws an error for failed requests or invalid data.

## 6. API Integration

The dashboard uses static mock REST JSON files stored in `public/api`.

| Endpoint | Purpose |
|---|---|
| `/api/transactions.json` | Returns the transaction dataset |
| `/api/empty.json` | Returns an empty transaction array |
| `/api/malformed.json` | Provides an invalid response for error testing |

The API URL is deployment-relative:

```js
const API_URL = `${import.meta.env.BASE_URL}api/transactions.json`;
```

The application uses the browser Fetch API. It checks HTTP status and validates the transaction response before rendering the data.

No private backend, external API, or credentials are required.

### Transaction data structure

Each transaction contains:

| Field | Type | Description |
|---|---|---|
| id | String | Unique transaction ID |
| date | String | ISO date (YYYY-MM-DD) |
| product | String | Product name |
| quantity | Integer | Positive item quantity |
| amount | Integer | Total amount in INR |
| currency | String | Currency |
| status | String | Paid, Pending, or Refunded |

## 7. Dashboard Metric Definitions

Metrics are calculated using the complete fetched dataset, not filtered table results.

- **Paid revenue:** Sum of amounts for Paid transactions only.
- **Transactions:** Count of all fetched transactions.
- **Paid orders:** Count of Paid transactions.
- **Pending orders:** Count of Pending transactions.

## 8. Search, Filtering, and Sorting

- Search matches transaction ID or product name.
- Search is case-insensitive and supports substring matching.
- Status filtering supports All, Paid, Pending, and Refunded.
- Search and status filters work together.
- Sorting supports newest-first and oldest-first.
- Transactions with equal dates use transaction ID as a stable tie-breaker.
- All matching results are displayed; pagination is not required.

## 9. Error and Loading Handling

The application supports:
- Loading state while the API request is in progress.
- Empty state when the API returns no transactions or no matching records.
- Error state when the HTTP request fails or the response schema is invalid.
- Retry action to repeat a failed request.

## 10. Testing

The project includes a test matrix in `INPUT_FILES/TEST_MATRIX.csv`.

Testing scenarios cover:
- Successful API response and summary metrics.
- Search, status filtering, and sorting.
- Empty and malformed API responses.
- HTTP failure and retry.
- Loading state.
- Keyboard navigation and accessibility.
- Responsive desktop, tablet, and mobile layouts.
- Second-browser verification.
- Production build and deployment-relative API paths.

Refer to the completed test matrix and genuine browser evidence for actual test results.

## 11. Deployment

For Vercel, Netlify, or an equivalent Vite-compatible hosting platform:

- Build command: `npm run build`
- Output directory: `dist`

The API fixture files are included in the public assets and are deployed with the Vite application.

## 12. Repository Hygiene

Do not commit:
- `node_modules/`
- `dist/`

Include:
- Application source code.
- Public logo.
- Mock API fixtures.
- CSS Modules.
- Package manifest and lockfile.
- README and relevant submission evidence.
