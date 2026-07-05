# ElderAssist

*A Realtime Web-Based Elder Care Coordination Platform*

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC)
![Status](https://img.shields.io/badge/Development-Phase-orange)

---

## Project Overview

ElderAssist is a web-based platform designed to help families coordinate assistance for elderly parents who live independently while their children reside in different cities or countries. The platform connects family members with local helpers who can perform day-to-day support activities such as grocery shopping, medicine collection, hospital visits, household assistance, emergency response, and other essential services.

The project aims to reduce the challenges faced by elderly individuals living alone while also creating flexible work opportunities for local helpers.

This project is being developed as part of a **Master's Software Engineering Project**.

---

## Problem Statement

Modern migration for education, employment, and permanent settlement has resulted in many elderly parents living independently without immediate family support.

Although various digital platforms provide transportation, food delivery, or household services, there is currently no centralized platform specifically designed to coordinate trusted local assistance for elderly individuals.

ElderAssist addresses this problem by providing a secure platform where:

- Family members can request assistance for elderly parents.
- Helpers can discover and accept nearby tasks.
- Emergency requests can be communicated quickly.
- Task progress can be monitored in realtime.

---

## Current Development Status

This repository contains the **Development Phase Prototype**.

### Implemented Features

- User Registration
- Secure Login Authentication
- Role-Based Access Control
- Family Member Dashboard
- Helper Dashboard
- Task Posting
- Available Tasks
- Task Acceptance
- Completed Task Management
- Elder Profile Management
- Emergency Request Module
- Notification Module
- Realtime Synchronization
- Responsive User Interface
- Cloud Database Integration

---

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

### Backend

- Supabase

### Database

- PostgreSQL

### Authentication

- Supabase Authentication

### Cloud Storage

- Supabase Storage

### Realtime Services

- Supabase Realtime

---

## System Architecture

The application follows a modern full-stack architecture.

```
React Frontend
        │
        ▼
Supabase Client SDK
        │
 ┌──────┼────────┐
 │      │        │
 ▼      ▼        ▼
Auth PostgreSQL Storage
        │
        ▼
Realtime Synchronization
        │
        ▼
Automatic UI Updates
```

---

## User Roles

### Family Member / Elder

- Register and Login
- Manage Elder Profiles
- Create Assistance Tasks
- View Posted Tasks
- Track Completed Tasks
- Send Emergency Requests
- Receive Notifications

### Helper

- Register and Login
- Browse Available Tasks
- Accept Tasks
- Complete Tasks
- View Emergency Alerts
- Receive Notifications
- Manage Profile

---

## Project Structure

```
elderassist-v2
│
├── public
├── src
│   ├── components
│   ├── context
│   ├── layouts
│   ├── lib
│   ├── pages
│   ├── types
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/rakeshvicky7/ElderAssist.git
```

Open the project

```bash
cd ElderAssist
```

Install dependencies

```bash
npm install
```

Configure environment variables

Create a `.env` file and add your Supabase credentials.

```
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Start the development server

```bash
npm run dev
```

The application will run at

```
http://localhost:5173
```

---

## Screenshots

The following interfaces have been implemented during the development phase.

- Homepage
- Registration
- Login
- Family Dashboard
- Helper Dashboard
- Task Management
- Emergency Module
- Notifications
- Profile Management

*(Screenshots will be added in future updates.)*

---

## Future Improvements

The next development phase will focus on improving the quality and usability of the existing prototype by implementing:

- Improved User Interface and User Experience
- Enhanced Input Validation
- Better Helper Verification
- Improved Error Handling
- Dashboard Enhancements
- Performance Optimization
- Comprehensive Functional Testing
- Security Testing
- Production Deployment
- Documentation Refinement

---

## Development Methodology

The project follows an iterative software engineering approach consisting of:

1. Requirements Analysis
2. System Design
3. Implementation
4. Testing
5. Evaluation
6. Continuous Improvement

Development is performed incrementally, with each completed feature being tested before integration into the overall system.

---

## License

This project is developed for academic purposes as part of a Master's Software Engineering programme.

---

## Author

**Rakesh**

Master's Software Engineering Project

2026
