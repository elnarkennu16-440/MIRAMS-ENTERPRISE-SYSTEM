# MIRAMS — Manufacturing Internal Request & Asset Management System

MIRAMS is a full-stack, role-aware enterprise web application built for electronics manufacturing environments. It integrates hardware lifecycle tracking, IT helpdesk ticketing, equipment maintenance schedules, and department supply requisitions into a unified digital workspace with Spatie Role-Based Access Control (RBAC).

---<img width="954" height="481" alt="image" src="https://github.com/user-attachments/assets/3de4a1fa-6300-4346-811a-72cbd5b49444" />


# Key Features

* **Multi-User Self-Registration & Approval Center:** Public account request portal with status interceptors (`pending`, `approved`, `rejected`, `suspended`) and Super Admin moderation controls.
* **Configuration-Driven RBUX (Role-Based User Experience):** Dynamic UI matrix delivering tailored workspace views, sidebar navigation, KPI cards, and quick actions for 8 operational tiers.
* **8 Operational Tiers:** Super Admin, IT Admin, Department Manager, Warehouse Staff, Maintenance, HR, Executive Viewer, and Shop Floor Employee.
* **Compact 80% Visual Density & Collapsible Sidebar:** Fluid desktop navigation with GPU-accelerated transition engine, persistent collapse state, and automatic content reflow.
* **Parallax & Glassmorphic Motion:** Smooth single-canvas background parallax scrolling and frosted glass window components.
* **Audit Trail & PDF Governance:** Live database activity logs and instant downloadable PDF executive reports.

<img width="959" height="479" alt="image" src="https://github.com/user-attachments/assets/54922f69-b121-4a19-86a2-1331ff2ba367" />


# 🛠️ Tech Stack

### **Frontend**
* **Framework:** React.js (TypeScript) + Vite
* **Styling:** Tailwind CSS + Custom Industrial Dark Theme Engine
* **Icons & Charts:** Lucide React, ApexCharts
* **HTTP Client:** Axios (Sanctum Interceptor Configured)

### **Backend**
* **Framework:** Laravel 11 (PHP 8.2+)
* **Authentication:** Laravel Sanctum (Token-Based)
* **Authorization:** Spatie Laravel-Permission (RBAC)
* **Database:** MySQL / PostgreSQL

    │   ├── config/           # RBAC Permission, Sidebar & Dashboard Matrices
    │   ├── App.tsx           # Router & Workspace Dashboard Engine
    │   └── App.css           # 80% Visual Density & Motion Transition Engine
    └── public/               # Industrial Hero & Parallax Canvas Assets
