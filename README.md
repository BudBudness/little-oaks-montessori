# Little Oaks Montessori

Public-facing school website for Little Oaks Montessori in Nyamitanga, Mbarara, Uganda.

## Scope

- School identity and Montessori approach
- Early-years learning information for ages 1–6
- Parent and guardian information
- Contact details and directions
- Installable, mobile-first Progressive Web App

Admissions enquiries and the admissions process are handled in person at the school. This site does not provide online applications, accounts, staff tools, backend services or a database.

## Stack

- React
- Vite
- Static build output
- Web App Manifest and service worker

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm ci
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Configuration

The site currently uses the confirmed school location and public telephone number in `src/App.jsx`. Replace the illustrative CSS artwork with approved school photography and add any additional verified school information before public launch.

## Deployment

The project is host-agnostic and builds to static files. No Cloudflare account, worker, database or hosted backend is required.
