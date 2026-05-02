# Backend Implementation Plan for Aaheli Classes Portal

This document outlines the strategy for converting the currently static Aaheli Classes Portal (`AAC-Portal`) into a dynamic application with a functioning backend, managed via the `AAC-Admin` dashboard.

## 1. Architecture & Tech Stack

Since both `AAC-Portal` and `AAC-Admin` are built with Next.js, the most efficient and cohesive backend approach is to use **Next.js API Routes (or Server Actions)** combined with a modern ORM and a relational database.

*   **Database**: PostgreSQL (Vercel Postgres, Supabase, or Neon)
*   **ORM**: Prisma or Drizzle ORM (Prisma is highly recommended for rapid schema iteration and type safety)
*   **Authentication (Admin)**: NextAuth.js (Auth.js) or Clerk for securing the `AAC-Admin` dashboard.
*   **Data Fetching/Mutations**: React Server Components (RSC) and Next.js Server Actions for the Portal, to keep the client bundle size small and SEO optimal.

## 2. Database Schema (Proposed)

We need to store data for the dynamic sections of the portal.

### A. Leads / Inquiries (Contact Form)
To capture parents registering for free assessments or asking questions.
*   `id` (UUID, Primary Key)
*   `parentName` (String)
*   `childName` (String, Optional)
*   `phoneNumber` (String)
*   `email` (String, Optional)
*   `programOfInterest` (Enum: Abacus, Vedic Maths, Phonics, Rubik's Cube)
*   `message` (Text, Optional)
*   `status` (Enum: NEW, CONTACTED, ENROLLED, CLOSED)
*   `createdAt` / `updatedAt` (DateTime)

### B. Testimonials / Reviews
To dynamically populate the "What Parents Say About Us" section.
*   `id` (UUID, Primary Key)
*   `authorName` (String)
*   `relation` (String - e.g., "Parent of 8-year-old")
*   `program` (String)
*   `content` (Text)
*   `rating` (Int, 1-5)
*   `isPublished` (Boolean - allows admins to approve reviews before they appear on the site)
*   `createdAt` (DateTime)

### C. Site Settings (Optional but Recommended)
To allow admins to update hero text, WhatsApp numbers, or statistics without deploying code.
*   `key` (String, Unique)
*   `value` (JSON or Text)

## 3. Step-by-Step Implementation Strategy

### Phase 1: Database Setup & ORM Integration
1.  Provision a PostgreSQL database.
2.  Initialize Prisma/Drizzle in **both** `AAC-Portal` and `AAC-Admin` (or create a shared internal package if utilizing a monorepo structure like Turborepo. If separate, you can maintain the schema in `AAC-Admin` and expose APIs, or share the schema file).
3.  Define the schema for `Lead` and `Testimonial`.
4.  Generate the client and run migrations.

### Phase 2: Building the AAC-Admin Backend
1.  **Authentication**: Implement login for the admin portal to protect the data.
2.  **Lead Management**: Build an interface to view, filter, and update the status of incoming inquiries.
3.  **Testimonial Management**: Build an interface to add, edit, and publish/unpublish testimonials.
4.  **API Construction**: Build secure API routes (e.g., `POST /api/leads`) that the `AAC-Portal` can communicate with, OR configure CORS so the Portal can hit Admin endpoints.

### Phase 3: Integrating the Portal (AAC-Portal)
1.  **Dynamic Testimonials**: Replace the hardcoded `testimonials` array in `achievements.tsx` with a server-side fetch to the database (using React Server Components).
2.  **Contact Form / CTA Assessment**: 
    *   Currently, "Book Free Assessment" redirects to WhatsApp. We can keep this OR build a modal with a form that submits a `Lead` directly to the database.
    *   Implement Server Actions in the contact form to write directly to the `Lead` table.
3.  **Loading & Error States**: Implement standard Next.js `loading.tsx` and `error.tsx` for dynamic sections.

## 4. Next Steps
1.  **Confirm Database Provider**: Do you have a preference for where the database is hosted? (e.g., Vercel Postgres is easiest if deploying to Vercel).
2.  **Contact Form vs. WhatsApp**: Do you want to replace the WhatsApp links with lead capture forms, or keep WhatsApp and just add a contact form elsewhere?
3.  **Monorepo vs. Multirepo**: Are `AAC-Admin` and `AAC-Portal` completely separate repositories, or can they share database code? If they are separate, we will likely have the Portal call the Admin's APIs.
