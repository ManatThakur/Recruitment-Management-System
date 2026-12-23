# Recruitment Management System

A Node.js recruitment management application.

## Deploying to Vercel

1. Import this GitHub repository into Vercel and keep the project root at the repository root.
2. Add `MONGO_URI` in **Project Settings → Environment Variables** for each environment you deploy to.
3. Ensure the MongoDB deployment accepts connections from Vercel, then deploy with the default Express settings.

The MongoDB connection string is required at runtime and should not be committed to the repository. Local development can continue to use a root `.env` file.
