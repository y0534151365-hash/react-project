# Helpdesk System - Frontend

A modern, responsive Helpdesk application built with React, TypeScript, and Material UI. This system allows users to manage support tickets, track their status, and communicate with support agents.

## 🚀 Features

### 🎫 Ticket Management
- **Create & Manage:** Users can open new tickets, view their history, and track status updates.
- **Dual View:** Toggle between a detailed **List View** and a visual **Grid View** for tickets.
- **Rich Details:** Each ticket displays priority, status, creator email, and timestamps.

### 💬 Communication
- **Comments System:** Chat-like interface for discussions on tickets.
- **Real-time Updates:** Visual indicators for status and priority changes.

### 🛡️ Admin Dashboard
- **Analytics:** Visual charts (Bar Charts) displaying ticket distribution by Status and Priority.
- **Management:** Full control over Users, Priorities, and Statuses.
- **Role-Based Access:** Protected routes ensuring only authorized personnel access admin features.

### 🎨 UI/UX
- **Modern Design:** Clean interface using Material UI with a custom Blue/Cyan theme.
- **Responsive:** Fully adapted for desktop and mobile devices.
- **Animations:** Smooth transitions using Framer Motion.
- **Feedback:** Interactive notifications using React Toastify and SweetAlert2.

## 🛠️ Tech Stack

- **Core:** React 18, TypeScript, Vite
- **State Management:** Redux Toolkit
- **Routing:** React Router DOM
- **UI Framework:** Material UI (MUI) v6
- **Styling:** Emotion, Framer Motion
- **Data Visualization:** Recharts
- **HTTP Client:** Axios
- **Utilities:** Date-fns, React Hook Form

## 📦 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd helpdesk-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📂 Project Structure

```
src/
├── api/            # API integration (Axios setup)
├── components/     # Reusable UI components
├── config/         # Configuration files (Env variables)
├── pages/          # Application pages (Dashboard, Login, Tickets, etc.)
├── routes/         # Routing configuration & Protected routes
├── store/          # Redux store slices and selectors
├── styles/         # Global styles and Theme configuration
├── types/          # TypeScript interfaces and types
└── utils/          # Helper functions (Storage, Alerts)
```
