# Ecamp — Full-stack E-commerce Platform

Ecamp is my first full-stack e-commerce project — and it was not built as a simple demo store. It is a complete selling system: a three-level category tree, a banner system with multiple banner types, product browsing with infinite-scroll filtering, Stripe payments, and a separate admin panel that runs the whole store. The commit history (200+ commits) shows it growing, feature by feature, into the platform it became.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)

## Core systems

### 1. Three-level category tree
Real stores do not fit in one flat list of categories. Ecamp organises products in three levels — **category → sub-category → sub-sub-category** — so a catalogue can grow from dozens of products to thousands without turning into a pile. Browsing and filtering follow the tree: a customer can start broad and narrow down level by level.

### 2. Banner system — many types
The storefront is not one static hero image. Ecamp supports **multiple types of banners**, managed from the admin panel, so campaigns, offers and featured collections can be promoted across the store without touching code.

### 3. Product catalogue
Products live at the deepest level of the category tree and are managed end-to-end from the admin — created, categorised and presented in the storefront with their images and details.

### 4. Infinite-scroll filtering
Product lists keep loading as the customer scrolls — no page reloads, no "next page" dead ends — and the filters stay live while the list grows. Filtering by category levels and other criteria works together with the continuous loading, so narrowing a large catalogue down to the right products feels instant instead of paginated.

### 5. Stripe payments
Checkout runs through **Stripe**, so the store takes real card payments instead of ending at a cash-only form.

### 6. A separate admin panel that manages everything
The admin (`my-app/`) is its own application, not a page inside the store: categories and their sub-levels, banners, products and orders are all managed from it. The storefront is what customers see; the admin is where the store is actually run.

## How it fits together

```mermaid
flowchart LR
    C["Customers"] --> FE["Storefront<br/>Frontend/"]
    FE --> CAT["Category tree<br/>category → sub → sub-sub"]
    FE --> FILT["Infinite-scroll<br/>filtering"]
    FE --> CO["Checkout<br/>Stripe"]
    O["Owner / staff"] --> AD["Admin panel<br/>my-app/<br/>categories · banners · products · orders"]
    FE --> API["Express API<br/>Server/"]
    AD --> API
    CO --> API
    API --> DB[("MongoDB")]
```

## Repository map

| Part | Folder | What it does |
|---|---|---|
| Storefront | `Frontend/` | Product browsing with the category tree, infinite-scroll filtering, cart and Stripe checkout |
| Admin panel | `my-app/` | Manage categories (all three levels), banners, products and orders |
| API | `Server/` | Express server organised by feature: `Api`, `Controllers`, `Models`, `Routes`, `MiddleWare`, `services`, `Utils`, `config` |

See `PROJECT_SHOWCASE.md` in this repository for a longer walkthrough of the project.

## Why this repo matters

This is where my full-stack work started — and it did not stay simple. The patterns that began here (deep category structures, admin-driven storefront content, one repository holding the customer app, the admin and the API, with the server split into controllers, models, routes and services) are the same patterns my later projects — Dinora, the College CMS, Dreamora — are built on.

## Running locally

1. Clone the repository.
2. Install dependencies in `Frontend/`, `my-app/` and `Server/`.
3. Create the server `.env` from the variable names used in `Server/config` (MongoDB connection, JWT secret, Stripe keys, ports).
4. Start the server first, then the storefront and admin apps.
