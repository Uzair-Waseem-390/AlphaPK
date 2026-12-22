# AlphaPK — ERP for Inventory, Billing and Accounting

[![CI](https://github.com/Uzair-Waseem-390/AlphaPK/actions/workflows/ci.yml/badge.svg)](https://github.com/Uzair-Waseem-390/AlphaPK/actions/workflows/ci.yml)

AlphaPK is a full-stack ERP built for a trading business. It covers purchasing, inventory with FIFO costing, billing, payments, a double-entry style ledger, taxes, cash and investor management, profit reporting and financial statements. It replaces manual ledger and tax calculation with automated, auditable workflows.

**Stack:** Django 6 · Django REST Framework · PostgreSQL · JWT (SimpleJWT) · WeasyPrint · React 19 (Vite) · Tailwind CSS 4 · TanStack Query · Recharts · Expo (mobile client)

---

## Features

| Area | What it does |
|---|---|
| **Purchases and inventory** | Suppliers, categories, shelves, products, purchase orders, returns, lost-inventory records, stock-movement history |
| **FIFO costing** | Stock is costed first-in-first-out, so cost of goods sold and inventory valuation reflect real purchase batches |
| **Billing** | Customers, invoices, payments, returns, due and outstanding invoices, PDF invoices (WeasyPrint) |
| **Taxes** | Automated GST and WHT (withholding tax) calculation, GST and WHT payment tracking |
| **Ledger and accounting** | Supplier and customer ledgers, AR and AP ageing, income statement, balance sheet, cash-flow statement, fixed-asset register |
| **Cash and investors** | Cash management, owner and investor transactions, payment methods, account transfers, investor payouts and growth history |
| **Profits** | Monthly profit, net profit and margin reports, business-worth tracking |
| **Assets and expenses** | Asset categories, items, payments, disposals and depreciation, plus recurring expenses with templates and due posting |
| **Customer credit score** | Credit score and score history per customer |
| **Reports** | 15+ printable reports (sales tax, inventory valuation, expenses, returns, credit customers and more) from one shared report template |
| **Activity log** | Who changed what, captured through middleware |
| **Backups** | Database backup and restore tooling with history |
| **B2B requests** | Signed partner-to-partner requests (rate sharing and purchase requests) |
| **Roles** | Admin and superuser permissions on every app |

## Architecture

The backend is split into 19 focused Django apps. Each app follows the same layered shape, so a new feature always goes in the same place:

```
models.py        data and constraints
selectors.py     all reads (queries)
services.py      all writes, wrapped in @transaction.atomic
serializers.py   request / response validation
views.py         thin, generics-based views — no business logic
permissions.py   IsAdminOrSuperuser
urls.py · admin.py · tests.py
```

Rules the codebase enforces (documented in [`instructions/architecture.md`](instructions/architecture.md)):

- **O(1) dashboard reads.** Totals are read from stored singleton rows (for example `CashFlow`, `TaxFlow`, `AssetFlow`), not recomputed with `Sum()` over history.
- **Soft delete.** Records with audit value are flagged `is_deleted`, never removed.
- **Pagination everywhere.** Every list endpoint uses the global paginator.
- **Atomic writes.** Every service that changes money or stock runs inside a database transaction.
- **DRY reporting.** One base report view and template serve all reports. Only genuinely unique documents (invoice, purchase order) have their own.

Security: JWT access tokens (15 minutes) and refresh tokens (7 days) with a token blacklist, per-user and anonymous throttling, a configurable admin URL path, CORS allow-list, and WhiteNoise for static files with Gunicorn for production.

## Project structure

```
AlphaPK/
├── backend/            # Django project
│   ├── backend/        # settings, urls, pagination, search, PDF utils
│   ├── purchases/ billing/ rates/ ledger/ accounting/ reports/
│   ├── taxes/ cash_flow/ cash_management/ payment_methods/
│   ├── profits/ assets/ recurring_expenses/ credit_score/
│   ├── activity_log/ backups/ data_entry/ users/ b2b/
│   ├── manage.py
│   └── requirements.txt
├── frontend/           # React + Vite web app
├── mobile_app/         # Expo (React Native) client
└── instructions/       # architecture, verification and performance notes
```

## Tests

The backend has 500+ test cases across 21 test modules, covering billing (the largest suite), accounting, purchases, payment methods, the B2B signing and wake flows, ledgers and more.

```bash
cd backend
python manage.py test
```

## Getting started

**Prerequisites:** Python 3.12+, PostgreSQL, Node.js 18+. WeasyPrint needs its system libraries (Pango); see the [WeasyPrint install guide](https://doc.courtbouillon.org/weasyprint/stable/first_steps.html) for your OS.

### 1. Backend

```bash
git clone https://github.com/Uzair-Waseem-390/AlphaPK.git
cd AlphaPK/backend

python -m venv .venv
# Windows:  .venv\Scripts\activate      macOS/Linux:  source .venv/bin/activate
pip install -r requirements.txt
```

Create `backend/.env`:

```env
SECRET_KEY=change-me
DEBUG=True
BACKEND_URL=http://localhost:8000
PATH_ADMIN=admin                # URL path of the Django admin
COMPANY_NAME=Your Company

DB_NAME=alphapk
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432

# Optional
BACKUP_DATABASE=                # connection URL used by the backups app
DATA_GMAIL=                     # address used by the data-entry flow
B2B_PARTNER_SECRETS={}          # JSON: partner name -> shared secret
B2B_PARTNER_BASE_URLS={}        # JSON: partner name -> backend root URL
```

Then:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver          # http://localhost:8000
```

Health check: `GET /api/ping/`.

### 2. Web frontend

```bash
cd frontend
npm install
npm run dev                          # http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:8000
VITE_APP_NAME=AlphaPK
```

### 3. Mobile app (optional)

```bash
cd mobile_app/AlfaIndustries
npm install
npx expo start
```

## API overview

All endpoints are under `/api/` and require a JWT unless noted. Main groups: `auth/`, `users/`, `rates/`, `billing/`, `cash-flow/`, `ledger/`, `reports/`, `data-entry/`, `taxes/`, `cash-management/`, `assets/`, `recurring-expenses/`, `profits/`, `backups/`, `credit-score/`, `activity-log/`, `accounting/`, `payment-methods/`, `b2b/`. Purchases, inventory, suppliers and products are served from the `/api/` root.

## Deployment

The backend is production-ready with Gunicorn and WhiteNoise (`collectstatic`), and the frontend includes a `vercel.json` for Vercel. Set `DEBUG=False` and use strong secrets in production.

## Notes

- Real business data (customer spreadsheets, backup files, `.env` files) is git-ignored and never committed.
- `CLAUDE.md` and `instructions/` hold the engineering rules used when extending the project.
