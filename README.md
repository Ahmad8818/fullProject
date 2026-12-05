# Ecamp — Full-stack E-commerce

My first full-stack e-commerce project: a storefront, an admin panel and a REST API in one repository, with the commit history (200+ commits) showing how it grew from the first version to a working store.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

## How it fits together

```mermaid
flowchart LR
    C["Customers"] --> FE["Storefront<br/>Frontend/"]
    O["Owner / staff"] --> AD["Admin panel<br/>my-app/"]
    FE --> API["Express API<br/>Server/"]
    AD --> API
    API --> DB[("MongoDB")]
```

## What is inside

| Part | Folder | What it does |
|---|---|---|
| Storefront | `Frontend/` | Product browsing, cart and checkout flow for customers |
| Admin panel | `my-app/` | Manage products, orders and store content |
| API | `Server/` | Express server organised by feature: `Api`, `Controllers`, `Models`, `Routes`, `MiddleWare`, `services`, `Utils`, `config` |

See `PROJECT_SHOWCASE.md` in this repository for a longer walkthrough of the project.

## Why this repo matters

This is where my full-stack work started. The later projects on my profile — the restaurant system, the college CMS, Dreamora — all build on patterns that began here: one repository holding the customer app, the admin and the API, with the server split into controllers, models, routes and services instead of one large file.

## Running locally

1. Clone the repository.
2. Install dependencies in `Frontend/`, `my-app/` and `Server/`.
3. Create the server `.env` from the variable names used in `Server/config` (MongoDB connection, JWT secret, ports).
4. Start the server first, then the storefront and admin apps.
