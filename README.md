# HireHub 💼

A full-stack online job portal where candidates can find jobs and recruiters can hire talent — built to demonstrate end-to-end full-stack development with secure authentication, role-based access, and a React + Node.js + MongoDB architecture.

---

## 🚀 What It Does

HireHub connects users on one platform to simplify hiring:

- **Candidates** — search/filter jobs, view job details, apply, and track their applications
- **Recruiters** — post jobs and manage listings from a dashboard
- **Authenticated Users** — secure login/register flow with protected routes based on role

---

## 🛠️ Tech Stack

| Layer    | Technology                  |
| -------- | ---------------------------- |
| Frontend | React.js, React Router, Tailwind CSS |
| Backend  | Node.js, Express.js          |
| Database | MongoDB                      |
| Auth     | JWT (JSON Web Tokens)        |
| Icons/UI | Lucide React                 |

---

## ✨ Key Features

- 🔐 Secure registration/login with JWT-based authentication
- 🛡️ Protected routes — only logged-in users can access Dashboard, Profile, and Applied Jobs
- 🔎 Job search with a dedicated search bar (title, location)
- 📋 Job listings displayed as reusable, styled job cards
- 🌗 Light/Dark mode toggle with preference saved in local storage
- 📱 Fully responsive design (mobile menu, adaptive layouts)
- 👤 Global authentication state managed via React Context (`AuthContext`)

---

## 🏗️ How It's Built

```
React (UI) → REST API (Express + Node.js) → MongoDB (Data)
                      ↑
                JWT Middleware
          (protects routes like /dashboard, /profile)
```

- **Component-based architecture** — UI is broken into reusable components (Navbar, JobCard, SearchBar, Footer, LoadingSpinner) and full page views (Home, Jobs, JobDetails, Dashboard, Profile)
- **Global auth state** — `AuthContext` + a custom `useAuth()` hook share login state across the entire app without prop-drilling
- **Route protection** — `ProtectedRoute` component checks login status (and optionally user role) before rendering protected pages, redirecting to `/login` if unauthorized
- **Client-side routing** — React Router (`BrowserRouter`, `Routes`, `Route`) handles navigation between pages without full page reloads
- **Layouts** — `MainLayout` wraps public pages with Navbar/Footer; `DashboardLayout` wraps authenticated pages

---

## 📁 Project Structure

```
src/
├── components/      # Reusable UI: Navbar, JobCard, SearchBar, Footer, LoadingSpinner, ProtectedRoute
├── context/          # AuthContext - global auth state
├── hooks/            # useAuth - custom hook to access auth context
├── layouts/          # MainLayout, DashboardLayout
├── pages/            # Home, Login, Register, Jobs, JobDetails, Dashboard, Profile, AppliedJobs, NotFound
├── routes/           # AppRoutes - central route definitions
├── App.jsx           # Root component (Router + AuthProvider + Routes)
└── main.jsx          # App entry point
```

---

## ⚡ Quick Start

```bash
# Clone the repo
git clone https://github.com/sivalingam-R/Hire-Hub---Job-portal.git

# Frontend
cd Hire-Hub---Job-portal
npm install
npm run dev

# Backend (if running locally)
cd backend
npm install
npm start
```

---

## 🧠 What I Learned / Challenges Solved

- Implementing JWT-based authentication and using React Context to share login state globally
- Building protected routes that redirect unauthenticated users while preserving their intended destination
- Designing reusable, prop-driven components (JobCard, SearchBar, LoadingSpinner) for consistency across pages
- Managing UI state like dark mode persistence and mobile-responsive navigation

---

## 🔗 Live Demo

[hire-hub-job-portal-six.vercel.app](https://hire-hub-job-portal-six.vercel.app)

---

## 📬 Contact

**Sivalingam R** — sivalingam.r2026@gmail.com — [LinkedIn](https://www.linkedin.com/in/sivalingam-r-036107300/) — [GitHub](https://github.com/sivalingam-R)

