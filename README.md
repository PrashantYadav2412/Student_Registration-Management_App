# CampusReg — Student Registration & Management App (React)

A responsive Student Registration and Management web application built with React and Vite. Designed with clean component architecture (props, controlled state, derived filtering/sorting, and `localStorage` persistence), interaction-aware form validation, accessible native `<dialog>` modals, and a container-responsive directory table.

## Features

- **Student Registration Form**: Register new students with Full Name, unique Student ID (with one-click auto-generator), Email, Phone Number, Course/Program, Academic Year, Enrollment Status, GPA (`0.00` – `4.00`), and Residential Address.
- **Interaction-Aware Validation**: Validates required fields, character/format rules, GPA bounds, phone digit count, and duplicate Student ID or Email checks on blur/submit without premature errors while typing, moving focus to the first invalid field on failed submission.
- **View Student Details**: Inspect complete student profiles in an accessible modal dialog with quick email/phone links, timestamps, and one-click edit.
- **Search, Filter & Sort**: Real-time search across name, Student ID, email, phone, course, and year, paired with course/status filters and sortable columns.
- **Edit & Delete Management**: Load any student record into the form for editing, or remove records via a safe delete confirmation dialog.
- **Responsive Design**: Two-column sticky workspace on desktop and a stacked card directory on smaller screens, plus `localStorage` persistence seeded with sample records.

## Tech Stack

- React 19 (components, props, hooks, controlled forms)
- Vite 8
- Lucide React icons
- Modern CSS (custom properties, Flexbox, CSS Grid, `@container` queries, native `<dialog>`)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
