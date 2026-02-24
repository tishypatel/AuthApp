# AuthApp: Next.js Full-Stack Authentication Flow

A complete, production-ready authentication boilerplate built with the Next.js App Router. This project demonstrates a secure, hybrid authentication system featuring both traditional email/password credentials and OAuth providers, backed by a PostgreSQL database.



## 🚀 Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router, Turbopack)
* **Authentication:** [NextAuth.js (Auth.js)](https://next-auth.js.org/)
* **Database:** [Supabase](https://supabase.com/) (PostgreSQL)
* **ORM:** [Prisma](https://www.prisma.io/) (v7 with `@prisma/adapter-pg`)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Security:** `bcrypt` for password hashing

## ✨ Key Features

* **Hybrid Authentication:** Supports both custom Credentials (Email/Password) and OAuth (Google & GitHub) logins simultaneously.
* **Stateless Sessions:** Utilizes secure, encrypted JSON Web Tokens (JWT) for session management without cluttering the database with OAuth tokens.
* **Edge-Level Protection:** Implements Next.js Middleware to protect secure routes (e.g., `/dashboard`) at the edge, preventing unauthorized access and layout flashing.
* **Premium UX:** Features custom React state management for asynchronous form submissions and Tailwind-powered `animate-pulse` skeleton loaders for seamless page transitions.
* **Type-Safe Database Operations:** Uses Prisma Client generated specifically for the local application environment to ensure strict type safety across all database queries.

## 🛠️ Getting Started

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/your-username/AuthApp.git
cd AuthApp
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Set up Environment Variables
Create two files in the root of your project: `.env` and `.env.local`.

**.env** (Database Connections)
\`\`\`env
# Supabase Transaction connection pooler string (ends with ?pgbouncer=true)
DATABASE_URL="postgresql://postgres.[your-project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"

# Supabase Direct connection string (port 5432)
DIRECT_URL="postgresql://postgres.[your-project-ref]:[password]@aws-0-[region].pooler.supabase.com:5432/postgres"
\`\`\`

**.env.local** (Authentication Secrets)
\`\`\`env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate_a_random_secret_string_here

GITHUB_ID=your_github_oauth_client_id
GITHUB_SECRET=your_github_oauth_client_secret

GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
\`\`\`

### 4. Initialize the Database
Push the Prisma schema to your Supabase PostgreSQL database and generate the local Prisma Client:
\`\`\`bash
npx prisma db push
npx prisma generate
\`\`\`

### 5. Run the Development Server
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure highlights

* `app/api/auth/[...nextauth]/route.ts`: Core NextAuth configuration and provider setup.
* `app/api/register/route.ts`: Custom backend route for secure password hashing and user creation.
* `middleware.ts`: Edge-level route protection for the `/dashboard` directory.
* `lib/prisma.ts`: Singleton Prisma client initialization using the PostgreSQL driver adapter.