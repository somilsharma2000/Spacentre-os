# Route & Role Access Map

**Status:** Required route structure for implementation. The route move in this branch only relocates the existing preview shell; it does not create authentication or complete the public site.

## Route groups

| Area | Routes | Access |
|---|---|---|
| Public website | `/`, `/services`, `/services/[slug]`, `/about`, `/gallery`, `/contact`, `/book`, `/privacy`, `/terms` | Public |
| Authentication | `/login`, `/forgot-password`, `/reset-password`, MFA challenge/recovery | Public but rate-limited |
| Admin overview | `/admin` | Authenticated + permission |
| Scheduling | `/admin/appointments`, `/admin/waitlist`, `/admin/calendar` | Role permission |
| CRM | `/admin/leads`, `/admin/customers`, `/admin/follow-ups` | Role permission |
| Catalog | `/admin/services`, `/admin/pricing`, `/admin/packages` | Role permission |
| Workforce | `/admin/staff`, `/admin/shifts`, `/admin/credentials`, `/admin/attendance` | Role permission |
| Facilities | `/admin/rooms`, `/admin/equipment`, `/admin/cleaning`, `/admin/maintenance` | Role permission |
| Front desk | `/admin/check-in`, `/admin/service-sessions` | Role permission |
| Commerce | `/admin/pos`, `/admin/invoices`, `/admin/payments`, `/admin/refunds` | Role permission |
| Inventory | `/admin/inventory`, `/admin/suppliers`, `/admin/purchase-orders` | Role permission |
| Finance | `/admin/finance`, `/admin/expenses`, `/admin/reconciliation`, `/admin/reports/finance` | Restricted |
| Growth | `/admin/marketing`, `/admin/content`, `/admin/reviews`, `/admin/campaigns` | Role permission |
| Governance | `/admin/users`, `/admin/roles`, `/admin/audit`, `/admin/integrations`, `/admin/settings` | Owner/privileged permissions |

## Role baseline

| Capability | Owner | Manager | Front Desk | Therapist/Staff | Inventory/Finance operator |
|---|---:|---:|---:|---:|---:|
| Business settings / users / roles | Full | Limited | No | No | No |
| Customer & lead operations | Full | Yes | Yes | Assigned/minimum | Limited if needed |
| Booking/calendar | Full | Yes | Yes | Own/assigned | No |
| Service catalogue/prices | Full | Manage if delegated | Read | Read assigned | No |
| Staff shifts/leave | Full | Manage | Read operational only | Own | No |
| Credential verification | Full | Delegated reviewer | No | Submit own only | No |
| Rooms/cleaning | Full | Yes | Operational | Assigned tasks | No |
| Checkout/payment record | Full | Yes | Permitted actions | No | Finance scope |
| Refund approval | Full | Threshold-limited | No | No | Threshold-limited if assigned |
| Inventory | Full | Yes | Limited | Consumption only | Assigned scope |
| Finance reports/export | Full | Limited | No | No | Assigned scope |
| Marketing content | Full | Yes | Draft/request | No | No |
| Integrations/secrets | Full | No by default | No | No | No |
| Audit log | Full | Scoped | No | No | Scoped |

Permissions must be fine-grained, server-enforced and deny-by-default. This table is the baseline; the owner can approve narrower permissions. Do not grant a permission just because a menu item is visible.

## Route implementation requirements

- Keep public marketing layout and admin application layout separate.
- Admin layout must verify session on the server before rendering protected content.
- Every API route independently checks authentication, permission and record scope.
- Redirect unauthenticated admin visitors to login with safe return URL; do not leak whether a user account exists.
- Return 403 for authenticated but unauthorized users; avoid exposing protected data in page HTML, RSC payloads, API errors or prefetch.
- Admin/auth pages set noindex; public site uses proper metadata, canonical, sitemap and robots.
- Public booking/enquiry forms use server validation, rate limits, bot mitigation, consent and abuse controls.
- Keep the preview shell labelled preview until real auth and backend are implemented. Do not present it as a secure admin workspace.
