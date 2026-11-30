# Enterprise Admin Portal Starter

A modern, production-grade starter Admin Portal application built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Vite**, featuring a clean modular architecture and first-class **Role-Based Access Control (RBAC)**.

---

## 🌟 Key Features

1. **Role-Based Access Control (RBAC)**
   - Granular permission matrix (`users:view`, `users:create`, `users:edit`, `users:delete`, `roles:manage`, `audit:view`, `products:manage`, `settings:edit`, etc.).
   - Pre-configured roles: `SuperAdmin`, `Manager`, `Editor`, and `Viewer`.
   - Declarative `<Protected permission="..." roles={[...]}>` wrapper component with customizable fallback/access-denied states.
   - Interactive role & user switcher in the top navigation bar for testing permissions in real-time.

2. **Reusable UI Component Library**
   - **`Button`**: Variants (`primary`, `secondary`, `outline`, `danger`, `ghost`), sizing, loading spinner, and icon support.
   - **`Card`**: Structured containers with header, subtitle, actions, and custom slot styling.
   - **`Badge`**: Status indicators with semantic color accents (`purple`, `info`, `success`, `warning`, `danger`).
   - **`Table`**: Generic, type-safe data grid with customizable column renderers and alignments.
   - **`Modal`**: Accessible dialog overlays with keyboard listeners (`Escape`), backdrops, and actions.
   - **`Input` & `SearchInput`**: Form controls with leading icon support, error indicators, and focus rings.

3. **Portal Sections & Pages**
   - **System Overview / Dashboard**: High-level telemetry stats, health indicators, operational alerts, and dynamic RBAC capability breakdown.
   - **User Directory**: List, search, role filtering, user provisioning modal, role updates, and deletion with RBAC enforcement.
   - **Role & Permissions Matrix**: Visual matrix detailing granular capabilities assigned across each role level with live switching.
   - **Product & Asset Catalog**: Catalog management with inventory status indicators, search, and SKU registration.
   - **Compliance & Audit Trail**: Real-time event log tracking actor IDs, source IP addresses, severity, and timestamps.
   - **System Settings**: Platform security toggles, MFA enforcement, session timeout controls, and webhook configuration.

---

## 📁 Project Architecture

```
src/
├── components/
│   ├── auth/
│   │   └── Protected.tsx           # Declarative RBAC access gate & AccessDeniedState
│   ├── layout/
│   │   ├── AppLayout.tsx           # Shell layout wrapper
│   │   ├── Header.tsx              # Top bar with role/account simulator
│   │   └── Sidebar.tsx             # Collapsible responsive navigation with badge indicators
│   └── ui/
│       ├── Badge.tsx               # Status & category pills
│       ├── Button.tsx              # Configurable action buttons
│       ├── Card.tsx                # Card component with headers & slots
│       ├── Input.tsx               # Inputs & search fields
│       ├── Modal.tsx               # Reusable modal dialog
│       └── Table.tsx               # Type-safe generic data grid
├── context/
│   └── AuthContext.tsx             # Authentication, active session, & RBAC state store
├── data/
│   └── mockData.ts                 # Seed users, role definitions, permissions, and audit items
├── pages/
│   ├── AuditPage.tsx               # Security audit trail & compliance view
│   ├── DashboardPage.tsx           # Main analytics and operational overview
│   ├── ProductsPage.tsx            # Inventory and asset catalog
│   ├── RolesPage.tsx               # Interactive RBAC entitlement matrix
│   ├── SettingsPage.tsx            # Platform parameters & security controls
│   └── UsersPage.tsx               # User directory, role assignment, and provisioning
├── types/
│   └── index.ts                    # Core TypeScript definitions (Role, Permission, User, etc.)
├── App.tsx                         # Root app orchestrator with view routing
├── index.css                       # Global styling & Tailwind CSS directives
└── main.tsx                        # Application mount point
```

---

## 🚀 Extending the Application

- **Adding a New Role or Permission**:
  1. Add the permission string to `Permission` in `src/types/index.ts`.
  2. Map permissions to roles in `ROLE_PERMISSIONS` in `src/data/mockData.ts`.
  3. Gate any new button, section, or page using `<Protected permission="your:permission">...</Protected>`.
- **Connecting a Real Backend / IdP**:
  - Replace the simulated state in `src/context/AuthContext.tsx` with standard JWT/OIDC authentication hooks (e.g. Auth0, AWS Cognito, Microsoft Entra ID).
