# FinishMatch — Application Landing Page

MVP validation landing page for FinishMatch. Collects applications from
interior finishing companies in Egypt ahead of platform launch. No auth, no
admin panel, no payments — just a form that writes to Firebase.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Firebase (Firestore + Storage) — client SDK only, no backend server needed

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in your Firebase project keys
npm run dev
```

Visit http://localhost:3000.

## Firebase setup

1. Create a Firebase project at https://console.firebase.google.com.
2. Enable **Firestore Database** (production mode) and **Storage**.
3. Add a Web App in Project Settings and copy the config values into `.env.local`.
4. Set Firestore security rules to allow public, write-only submissions
   (no reads, since there's no admin dashboard in this MVP):

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /applications/{applicationId} {
         allow create: if true;
         allow read, update, delete: if false;
       }
     }
   }
   ```

5. Set Storage rules to allow uploads into the `applications/` folder only,
   capped at 50 MB per file:

   ```
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /applications/{submissionId}/{fileName} {
         allow write: if request.resource.size < 50 * 1024 * 1024;
         allow read: if false;
       }
     }
   }
   ```

   Adjust `allow read` to `true` if you want yourself to be able to open
   uploaded file links directly from the Firestore console.

## Data model

Each submission creates one document in the `applications` collection:

```
applications/{autoId}
  companyInformation: { companyName, city, yearsOfExperience, companyDescription }
  ownerInformation:   { ownerName, phone, email }
  services:           string[]
  links:               { portfolioLink, instagram, facebook, website }
  additionalNotes:    string
  uploadedFiles:       { name, url, size, type }[]
  submissionDate:      ISO string
  createdAt:           Firestore server timestamp
```

Uploaded files are stored in Storage under `applications/{submissionId}/{fileName}`.

## Project structure

```
src/
  app/            Next.js App Router entry (layout, page, global styles)
  components/     Page sections (Hero, Features, ApplicationForm, ...)
  components/ui/  Reusable primitives (Button, FormField, FileUpload, ...)
  lib/             Firebase init + form validation
  types/           Shared TypeScript types
```

## Deployment

Deploys cleanly to Vercel: `vercel`, then add the same env vars from
`.env.local` in the Vercel project settings.
