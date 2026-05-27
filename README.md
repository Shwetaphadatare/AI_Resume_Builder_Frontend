# AI Resume Builder Frontend

Frontend application for an AI-powered Resume Builder built using React and Vite.

The application allows users to create professional resumes with AI-assisted content generation, theme customization, PDF download support, and complete resume management features.

Authentication is handled using Clerk.

---

# Features

* AI-generated resume summary using Google Gemini
* AI-generated work experience summaries
* Create and manage multiple resumes
* Edit resume details dynamically
* Delete resumes
* View resume preview in real time
* Download resume as PDF
* Theme color customization
* Responsive modern UI
* Authentication using Clerk
* Reusable UI components using shadcn/ui

---

# Tech Stack

* React
* Vite
* JavaScript
* Tailwind CSS
* shadcn/ui
* Clerk
* Google Gemini
* Axios

---

# Features Overview

## AI Features

* Generate professional resume summaries
* Generate developer work summaries
* AI-assisted resume content enhancement

---

## Resume Management

* Create resumes
* Edit resume details
* Delete resumes
* Rename resumes
* View resume preview

---

## Resume Sections

* Personal Details
* Summary
* Experience
* Education
* Skills
* Projects

---

## UI Features

* Dynamic form handling
* Real-time preview updates
* Custom theme colors
* Responsive layout
* Modern component-based architecture

---

# Authentication

Authentication is implemented using Clerk.

Users can:

* Sign up
* Sign in
* Securely manage resumes

The frontend sends authenticated user information to the backend APIs.

---

# PDF Download

Users can download resumes as PDF files directly from the application.

---

# Installation

## Clone Repository

```bash id="a2m7qt"
git clone <your-repository-url>
```

---

## Navigate to Project

```bash id="x4n8pk"
cd project-name
```

---

## Install Dependencies

```bash id="m6v1rd"
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory:

```env id="p3k9wx"
VITE_API_BASE_URL=your_frontend_url

VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

VITE_GEMINI_API_KEY=your_gemini_api_key
```

---

# Run Development Server

```bash id="u8r5zn"
npm run dev
```

---

# Build for Production

```bash id="h2q7tm"
npm run build
```

---

# Project Structure

```bash id="b5w9cy"
src/
│
├── components/
├── pages/
├── partials/
├── service/
├── lib/
├── auth/
├── context/
└── public/
```

---

# Future Improvements

* Multiple resume templates
* Drag-and-drop resume sections
* AI resume scoring
* ATS compatibility checker
* Multi-language support

---

# Author

Shweta Phadatare
