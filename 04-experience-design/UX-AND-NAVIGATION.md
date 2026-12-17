# UX & Navigation Specification

## Design objective
A premium, calm spa experience. Extensive backend capability must not become an overwhelming admin interface.

## Suggested primary navigation
- Command Center
- Bookings
- Customers
- Operations
- Sales & Finance
- Growth
- Inbox
- Website
- Reports
- Automations
- Administration

AI Copilot is globally accessible; it is not a substitute for clear workflows.

## Role-based landing pages
- Owner: revenue, occupancy, cash position, pending approvals, exceptions, customer retention, integration/AI health.
- Manager: bookings, staffing, room/resource utilization, daily tasks, exceptions.
- Front desk: today view, quick booking, check-in, checkout, walk-ins, customer lookup.
- Therapist/staff: own schedule, assigned service details, approved customer notes, break/leave.
- Marketing: content calendar, approvals, campaign performance, inbox and reputation.
- Finance: invoices, payment status, refunds, settlement reconciliation, daily close.

## Interaction standards
- Every action has clear feedback and a recoverable error state.
- Destructive and financial actions require confirmation and appropriate authorization.
- Bulk actions show an impact preview.
- Show source and freshness on metrics; distinguish live data from demo/sample.
- Avoid exposing technical IDs to ordinary staff.
- Responsive for desktop, tablet and mobile; front desk tablet usability is a key scenario.
- WCAG 2.2 AA is the target; validate keyboard navigation, focus, contrast, labels and screen-reader behavior.

## Screen inventory (initial)
Command Center; calendar/day view; booking create/edit; customer 360; lead pipeline; service catalogue; staff/skills/shifts; rooms/equipment; check-in queue; POS/checkout; payment/refund; daily close; packages/memberships; stock ledger; supplier/purchase order; content library; social calendar; campaign detail; inbox; reviews; website CMS; report builder; automation builder; approvals; AI activity/control; integrations hub; users/roles; privacy requests; audit log; system health.

## Navigation and integration placement decisions

### Primary navigation (single coherent product)
- Command Center
- Bookings
- Customers
- Operations
- Sales & Finance
- Growth
- Inbox
- Website
- Reports
- Administration

**Automations are not a separate top-level product destination.** Users encounter the relevant automation controls inside the workflow they are configuring: booking reminders in Bookings, customer follow-ups in CRM, low-stock rules in Inventory, content scheduling in Growth, and opening/closing tasks in Operations. A shared automation execution log and admin controls may be reached contextually by authorized roles.

### Administration > Settings
Super Admin-only settings include:
- Business profile and operating rules
- Users, roles and permissions
- Security and access
- Notifications and communication preferences
- **Integrations Hub** (provider accounts, scopes, connection health, reconnect/disconnect and usage)
- Data, retention and audit settings
- System health and operational controls

The Integrations Hub is a settings capability, not a separate product or a public staff navigation item. Owner-controlled account connections are deferred to the final integration phase. Before then, show only planned/not connected states; never imply a live connection.

### Contextual design rule
Each capability has one canonical module, one source-of-truth record and clear role permissions. Dashboards may summarize or deep-link to the canonical workflow, but must not create parallel versions of the same task or data.

## Brand and visual design system

The brand identity and reusable visual system are governed by [Brand Identity & Visual Design System](BRAND-AND-DESIGN-SYSTEM.md). Logo exploration and owner approval happen in Phase 2; reusable tokens/components are implemented in Phase 4. Do not treat generated concepts or unapproved mockups as the final logo or production UI.


## Expanded creative and UI visual system

The complete logo application matrix, print/digital collateral, creative pillars, campaign formats, screen inventory, role-based layouts, responsive behaviour and design delivery sequence are specified in [Creative, Brand Applications & UI Visual System](CREATIVE-AND-UI-VISUAL-SYSTEM.md). Treat generated concept images as inspiration only; their sample data is not live business data.
