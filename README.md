# HireHub 💼

A full-stack online job portal where candidates can find jobs and recruiters can hire talent — built to demonstrate end-to-end full-stack development with secure authentication, role-based access, and a relational database design.



---

## 🚀 What It Does

HireHub connects three types of users on one platform:

- **Candidates** — search/filter jobs, upload a resume, apply in one click, track application status
- **Recruiters** — post jobs, review applicants, update hiring stages
- **Admins** — approve recruiters, moderate listings, oversee the platform

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Python (Flask) |
| Database | MySQL |
| Auth | JWT (JSON Web Tokens) |

---

## ✨ Key Features

- 🔐 Secure registration/login for candidates and recruiters with JWT-based auth
- 🔎 Job search with filters (location, job type, experience level, salary range)
- 📄 Resume upload and storage (PDF/DOC/DOCX)
- 📋 One-click job applications with duplicate-prevention
- 📊 Application status tracking (Applied → Reviewed → Shortlisted → Hired)
- 🛡️ Role-based access control (candidate / recruiter / admin)
- 👨‍💼 Admin dashboard for platform moderation

---

## 🏗️ How It's Built

```
React (UI) → REST API (Flask) → MySQL (Data)
                  ↑
            JWT Middleware
        (role-based route guards)
```

- **Stateless auth** — JWT tokens carry the user's role, so the API scales without server-side sessions
- **Normalized schema** — separate tables for users, recruiters, jobs, applications, and resumes, with foreign keys and constraints enforcing data integrity (e.g., one application per user per job)
- **Clean separation of concerns** — routes handle HTTP, services hold business logic, models map to the database

---

## 📐 Database Design

Designed a relational schema covering 6+ tables (`users`, `recruiters`, `companies`, `jobs`, `applications`, `resumes`) with proper primary/foreign keys, unique constraints, and indexes for search performance.





---

## ⚡ Quick Start

```bash
# Backend
cd backend
pip install -r requirements.txt
flask run

# Frontend
cd frontend
npm install
npm run dev
```

---

## 🧠 What I Learned / Challenges Solved

- Implementing JWT-based role guards so candidates, recruiters, and admins each get scoped access
- Designing a schema that prevents duplicate applications at the database level, not just in app logic
- Building a filterable job search with MySQL full-text indexing

---

## 📬 Contact

**Sivalingam R** — [sivalingam.r2026@gmail.com](mailto:sivalingam.r2026@gmail.com) — [LinkedIn](#)www.linkedin.com/in/sivalingam-r-036107300
