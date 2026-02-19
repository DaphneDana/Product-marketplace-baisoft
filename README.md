# Product Marketplace

A fullstack Product Marketplace where businesses manage products with role-based access and an approval workflow.

**Tech stack:** Django REST Framework (backend) + Next.js with Tailwind CSS (frontend)

---

## Prerequisites

Install these before anything else:

### 1. Python (3.10 or higher)

- **Windows:** Download from https://www.python.org/downloads/ — **check "Add Python to PATH"** during install
- **Mac:** `brew install python` (install [Homebrew](https://brew.sh) first if you don't have it)
- **Linux (Ubuntu/Debian):** `sudo apt update && sudo apt install python3 python3-pip python3-venv`

Verify: `python3 --version`

### 2. Node.js (18 or higher)

- **All platforms:** Download from https://nodejs.org/ (pick the LTS version)
- **Mac:** `brew install node`
- **Linux:** `sudo apt install nodejs npm`

Verify: `node --version` and `npm --version`

### 3. Git

- **Windows:** Download from https://git-scm.com/downloads
- **Mac:** `brew install git` (or it comes with Xcode Command Line Tools)
- **Linux:** `sudo apt install git`

---

## Setup

### Step 1: Clone the repo

```bash
git clone https://github.com/DaphneDana/Product-marketplace-baisoft.git
cd Product-marketplace-baisoft
```

### Step 2: Set up the backend

```bash
# Go to backend folder
cd backend

# Create a virtual environment (keeps dependencies isolated)
python3 -m venv venv

# Activate it:
# On Mac/Linux:
source venv/bin/activate
# On Windows (Command Prompt):
venv\Scripts\activate
# On Windows (PowerShell):
venv\Scripts\Activate.ps1

# Install Python dependencies
pip install -r requirements.txt

# Create the database tables
python manage.py migrate

# Load sample data (test users, products, etc.)
python manage.py seed_data
```

### Step 3: Set up the frontend

Open a **new terminal** (keep the backend terminal open):

```bash
# Go to frontend folder (from the project root)
cd frontend

# Install JavaScript dependencies
npm install
```

---

## Running the App

You need **two terminals running at the same time**.

### Terminal 1 — Backend (Django)

```bash
cd backend
source venv/bin/activate    # Mac/Linux
# venv\Scripts\activate     # Windows
python manage.py runserver
```

Backend runs at: **http://localhost:8000**

### Terminal 2 — Frontend (Next.js)

```bash
cd frontend
npm run dev
```

Frontend runs at: **http://localhost:3000**

Open **http://localhost:3000** in your browser.

---

## Test Accounts

All passwords are `password123`

| Username | Role | Business | Can do |
|---|---|---|---|
| `acme_admin` | Admin | Acme Corp | Everything |
| `acme_editor` | Editor | Acme Corp | Create/edit products |
| `acme_approver` | Approver | Acme Corp | Approve/reject products |
| `acme_viewer` | Viewer | Acme Corp | View only |
| `globex_admin` | Admin | Globex Inc | Everything (own business) |

---

## How It Works

### Roles & Permissions

| Role | Create/Edit Products | Approve/Reject | Manage Users | View Products |
|------|---------------------|----------------|--------------|---------------|
| Admin | Yes | Yes | Yes | Yes |
| Editor | Yes | No | No | Yes |
| Approver | No | Yes | No | Yes |
| Viewer | No | No | No | Yes |

### Product Approval Workflow

```
Draft  →  Submit for Approval  →  Pending Approval  →  Approved (visible to public)
                                                    →  Rejected (back to Draft)
```

- **Editors/Admins** create products (start as Draft)
- **Editors/Admins** submit drafts for approval
- **Approvers/Admins** approve or reject pending products
- **Only approved** products appear on the public homepage

### Business Isolation

Each business can only see and manage their own products and users. Acme Corp users cannot see Globex Inc data, and vice versa.

---

## Pages

| URL | Description | Access |
|-----|-------------|--------|
| `/` | Public product listing (approved only) | Everyone |
| `/login` | Login page | Everyone |
| `/register` | Register a new business + admin account | Everyone |
| `/dashboard` | Dashboard home | Logged in |
| `/dashboard/products` | Product management table | Logged in |
| `/dashboard/products/new` | Create new product | Editor, Admin |
| `/dashboard/products/[id]/edit` | Edit a product | Editor, Admin |
| `/dashboard/users` | User management | Admin only |

---

## Troubleshooting

**"python3 not found"** — Try `python` instead of `python3` (Windows often uses `python`)

**"port already in use"** — Another process is using port 8000 or 3000. Kill it or use a different port:
```bash
python manage.py runserver 8001    # different backend port
```

**"CORS error in browser console"** — Make sure the backend is running on port 8000. If you changed the port, update `frontend/src/lib/api.ts` to match.

**"No module named django"** — You forgot to activate the virtual environment. Run `source venv/bin/activate` (Mac/Linux) or `venv\Scripts\activate` (Windows) first.
