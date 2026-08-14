# MIRAMS — Development & Project Guidelines

## 1. Project Overview

MIRAMS (Manufacturing Internal Request & Asset Management System) is a full-stack enterprise web application designed to centralize internal employee requests, asset management, IT support, approvals, maintenance, office supplies, notifications, reporting, and administrative operations within a manufacturing environment.

MIRAMS provides a unified internal platform where authorized users can submit, manage, approve, track, and monitor operational requests and company assets through role-based workflows.

The system is designed as an internal enterprise application rather than a public-facing website.

---

## 2. Project Objectives

MIRAMS was developed to:

* Centralize internal company requests and services.
* Improve asset visibility and accountability.
* Provide structured approval workflows.
* Support IT-related issue reporting and ticket management.
* Manage asset borrowing, releasing, and returning.
* Handle maintenance and equipment-related requests.
* Manage office supply requests.
* Provide role-specific dashboards and navigation.
* Provide notifications and activity tracking.
* Maintain auditability of important system actions.
* Provide operational reports and analytics.
* Reduce reliance on manual and disconnected request processes.

---

## 3. Core System Modules

The completed system is organized around the following major functional areas:

### Authentication & Authorization

* User authentication
* Role-based access control
* Permission-based navigation
* Session management
* Protected system areas

### Dashboard & Analytics

* Role-specific dashboards
* KPI cards
* Operational statistics
* Charts and analytics
* Recent activity
* Quick actions

### Asset Management

* Asset records
* Asset inventory
* Asset status tracking
* Asset details
* Asset availability
* Asset assignment and accountability

### Asset Borrowing & Return

* Borrow requests
* Approval workflow
* Asset release
* Return processing
* Request status tracking
* Asset availability updates

### IT Support & Ticketing

* IT issue reporting
* Ticket creation
* Ticket status management
* Ticket assignment
* Ticket resolution tracking
* Support history

### Maintenance

* Maintenance requests
* Equipment issue reporting
* Maintenance status tracking
* Maintenance history

### Office Supplies

* Supply requests
* Request processing
* Approval workflow
* Request status tracking
* Supply records

### Notifications

* System notifications
* Request status notifications
* Approval-related notifications
* Activity updates

### Reports & Analytics

* Operational reports
* Asset-related reports
* Request statistics
* Ticket statistics
* Dashboard analytics

### User & Role Management

* User management
* Role management
* Permission management
* Role-based system access

### Audit Logging

* System activity tracking
* Administrative activity records
* Important action history
* Accountability and traceability

---

## 4. User Roles

MIRAMS follows a role-based access model.

Depending on the configured permissions, the system supports different levels of access for:

* Super Administrator
* Manager
* Warehouse / Asset Personnel
* Employee

Each role receives an appropriate dashboard, navigation structure, available actions, and system permissions.

Users should only be provided access to functionality required by their assigned responsibilities.

---

## 5. Architecture

MIRAMS follows a full-stack web application architecture consisting of:

### Frontend

* React
* TypeScript
* Tailwind CSS
* Component-based UI architecture
* Configuration-driven interface behavior

### Backend

* PHP
* Laravel
* REST-style API architecture
* Server-side validation
* Authentication and authorization
* Business workflow processing

### Database

* MySQL

The frontend communicates with backend services through application APIs, while the backend handles business logic, authentication, authorization, validation, and database operations.

---

## 6. Configuration-Driven Frontend

MIRAMS uses a configuration-driven approach for important role-based interface behavior.

Relevant configuration areas include:

* Sidebar configuration
* Dashboard configuration
* Widget configuration
* Permission matrix
* Quick action configuration

This approach allows interface elements to change according to the authenticated user's role and permissions without duplicating entire dashboard or navigation implementations.

The goal is to keep role-based UI behavior centralized, maintainable, and easier to extend.

---

## 7. UI & UX Guidelines

The MIRAMS interface follows an enterprise-oriented design approach.

The UI should prioritize:

* Clarity
* Consistency
* Accessibility
* Readability
* Efficient navigation
* Responsive behavior
* Clear status indicators
* Consistent spacing
* Predictable interaction patterns

The interface should maintain a professional industrial/corporate visual identity appropriate for an internal manufacturing environment.

Components should be reused whenever possible instead of creating visually inconsistent one-off elements.

---

## 8. Role-Based UI Guidelines

The interface must reflect the user's assigned role.

Examples:

### Administrator

Access to system-wide management, users, assets, requests, reports, audit logs, and configuration.

### Manager

Access to management dashboards, approvals, monitoring, and relevant reports.

### Warehouse / Asset Personnel

Access to asset inventory, asset release, return processing, and related asset workflows.

### Employee

Access to personal requests, asset borrowing, IT support, office supplies, notifications, and relevant personal information.

Role-based restrictions must be enforced by the backend as well as reflected in the frontend.

Frontend visibility alone must never be treated as a security mechanism.

---

## 9. Validation Guidelines

All important user inputs should be validated before processing.

Validation should cover:

* Required fields
* Valid formats
* Valid IDs
* Allowed values
* Request status
* User permissions
* Asset availability
* Duplicate or conflicting actions
* Invalid workflow transitions

Server-side validation must be implemented for security and data integrity.

Frontend validation may be used to improve user experience but must not replace backend validation.

---

## 10. Workflow Guidelines

MIRAMS workflows should follow controlled state transitions.

Examples include:

### Asset Request

```text
Submitted
   ↓
Pending Approval
   ↓
Approved / Rejected
   ↓
Released
   ↓
Returned
```

### IT Support Ticket

```text
Submitted
   ↓
Open
   ↓
In Progress
   ↓
Resolved
   ↓
Closed
```

Workflow status changes should only be available to authorized users and should follow the business rules defined by the system.

---

## 11. Security Guidelines

Security is a core requirement of MIRAMS.

The system should:

* Authenticate users before accessing protected resources.
* Enforce authorization on backend endpoints.
* Validate all incoming data.
* Protect sensitive operations through permissions.
* Prevent unauthorized role escalation.
* Avoid exposing sensitive system information.
* Maintain audit records for important administrative actions.
* Keep credentials and secrets outside publicly committed source code.
* Use environment configuration for sensitive values.

API endpoints must not rely solely on frontend restrictions.

---

## 12. Database Guidelines

Database operations should prioritize:

* Data integrity
* Consistency
* Appropriate relationships
* Referential integrity
* Clear naming conventions
* Valid status values
* Avoidance of unnecessary duplicate data

Database changes should be carefully reviewed before implementation because changes may affect existing workflows and API functionality.

---

## 13. API Guidelines

API endpoints should:

* Follow consistent naming conventions.
* Validate incoming requests.
* Verify authentication.
* Verify authorization.
* Return predictable responses.
* Return appropriate HTTP status codes.
* Handle errors safely.
* Avoid exposing unnecessary internal information.

Frontend components should communicate with backend functionality through defined API boundaries rather than directly accessing database logic.

---

## 14. Frontend Development Guidelines

Frontend code should prioritize:

* Reusable components
* Clear component responsibilities
* Centralized configuration where appropriate
* Consistent naming
* Maintainable state management
* Responsive layouts
* Consistent loading states
* Consistent empty states
* Consistent error handling

Avoid duplicating the same UI or business behavior across multiple pages when a reusable component or configuration can be used.

---

## 15. Error & Empty States

Important system screens should provide clear feedback for:

* Loading
* Successful operations
* Failed operations
* Empty data
* Unauthorized actions
* Invalid requests
* Missing records
* Network/API errors

Users should receive understandable messages rather than raw technical errors.

---

## 16. Auditability

Important administrative and operational actions should remain traceable through the audit logging system.

Examples include:

* User changes
* Role or permission changes
* Asset changes
* Request status changes
* Administrative actions
* Other security-sensitive operations

Audit records should provide enough information to understand what action occurred and when it occurred.

---

## 17. Responsive Design

The interface should support different screen sizes where applicable.

Primary considerations include:

* Desktop
* Laptop
* Tablet
* Mobile

Responsive layouts should preserve usability while avoiding unnecessary horizontal scrolling.

Enterprise data tables may require specialized responsive behavior depending on the amount of information displayed.

---

## 18. Development Principles

Future changes to MIRAMS should follow these principles:

1. Preserve existing business workflows unless a change is intentionally required.
2. Avoid unnecessary database modifications.
3. Reuse existing components where possible.
4. Keep role-based behavior centralized.
5. Maintain frontend/backend separation.
6. Validate all important operations on the server.
7. Avoid exposing secrets or environment-specific credentials.
8. Test affected workflows after significant changes.
9. Keep documentation synchronized with major architectural changes.
10. Prefer maintainability over unnecessary complexity.

---

## 19. Change Management

Before making significant changes:

1. Understand the existing implementation.
2. Identify affected modules.
3. Identify frontend and backend dependencies.
4. Check whether database changes are required.
5. Implement the smallest appropriate change.
6. Test the affected workflow.
7. Review for regressions.
8. Update documentation when necessary.
9. Commit changes using a clear commit message.

---

## 20. Recommended Commit Convention

Use descriptive commit messages following a conventional format.

Examples:

```text
feat: add asset borrowing workflow
fix: resolve request status update issue
refactor: simplify dashboard configuration
style: improve responsive dashboard layout
docs: update MIRAMS project documentation
chore: update project dependencies
```

Avoid vague messages such as:

```text
update
changes
final
fix stuff
new version


---

## 21. Project Status

MIRAMS has reached its completed application milestone covering the planned major system functionality and enterprise workflows.

The repository should now be treated as the finalized project baseline.

Future changes should be considered maintenance, bug fixes, security improvements, performance improvements, documentation updates, or intentionally planned feature enhancements rather than uncontrolled structural changes.

---

## 22. Final Development Principle

MIRAMS should remain:

Secure. Maintainable. Role-aware. Consistent. Scalable.

Any future development should preserve the integrity of the existing system while improving functionality, usability, reliability, and maintainability.
