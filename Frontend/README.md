# Full Stack E-Commerce Platform - Frontend

A modern, feature-rich e-commerce web application built with React, Vite, and cutting-edge technologies. This frontend application provides a seamless shopping experience with product browsing, cart management, user authentication, and secure checkout functionality.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Component Documentation](#component-documentation)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

- **User Authentication**: Secure login, registration, email verification, and password recovery
- **Product Catalog**: Browse products with filtering, search functionality, and detailed product views
- **Shopping Cart**: Add/remove items, manage quantities, and view cart summary
- **Wishlist**: Save favorite products for later
- **Checkout & Payment**: Stripe-integrated secure payment processing
- **User Profile**: Manage account information, addresses, and order history
- **Order Management**: Track orders and view order details
- **Responsive Design**: Fully responsive UI optimized for mobile, tablet, and desktop
- **Blog Section**: Read articles and updates
- **Real-time Notifications**: Toast notifications for user feedback
- **Image Zoom**: Interactive product image viewing with zoom functionality
- **Multi-language Phone Input**: International phone number support

---

## 🛠 Tech Stack

### Frontend Framework & Build Tool
- **React 19** - UI library for building interactive components
- **Vite 6** - Next-generation frontend build tool with HMR (Hot Module Replacement)
- **React Router DOM 7** - Client-side routing and navigation

### Styling & UI Components
- **Tailwind CSS 4** - Utility-first CSS framework
- **Material-UI (MUI) 7** - Comprehensive React component library
- **Styled Components 6** - CSS-in-JS styling solution
- **Emotion** - Lightweight CSS-in-JS library
- **Lucide React** - Beautiful, customizable SVG icons

### State Management & API
- **Axios** - HTTP client for API requests
- **Context API** - React built-in state management

### Authentication & Services
- **Firebase 12** - Authentication and real-time database
- **Stripe** - Payment processing and e-commerce platform

### UI Enhancements
- **Framer Motion 12** - Animation library for React
- **Swiper 11** - Touch slider library for carousels
- **React Hot Toast 2** - Toast notification system
- **React Collapse** - Collapsible component functionality
- **React Icons 5** - Icon library
- **React Inner Image Zoom 4** - Advanced image zoom functionality
- **React International Phone 4** - International phone number input
- **React Range Slider Input 3** - Range slider component

### Development Tools
- **ESLint 9** - Code quality and style checking
- **React Hooks ESLint** - Best practices for React hooks

---

## 📁 Project Structure

```
Frontend/
├── src/
│   ├── Components/              # Reusable UI components
│   │   ├── BannerLoading/       # Banner loading skeleton
│   │   ├── Banners/             # Banner display components
│   │   ├── BlogItem/            # Blog article components
│   │   ├── CaartPannel/         # Shopping cart panel
│   │   ├── CategoryCollapse/    # Category navigation
│   │   ├── Footer/              # Footer component
│   │   ├── Header/              # Header/Navigation component
│   │   ├── HomeSlider/          # Home page slider
│   │   ├── HomeSliderV2/        # Alternative home slider
│   │   ├── MobileSwiperCard/    # Mobile carousel cards
│   │   ├── PopularProduct/      # Popular products section
│   │   ├── ProductItemView/     # Product item display
│   │   ├── ProductLoading/      # Product loading skeleton
│   │   ├── ProductZoom/         # Product image zoom
│   │   ├── QuantityBox/         # Quantity selector
│   │   ├── Search/              # Search functionality
│   │   └── Sidebar/             # Sidebar navigation
│   ├── Pages/                   # Page components (routes)
│   │   ├── Home/                # Home page
│   │   ├── ProductListing/      # Product listing page
│   │   ├── ProductDetail/       # Product detail page
│   │   ├── Login/               # Login page
│   │   ├── Register/            # Registration page
│   │   ├── Verify/              # Email verification
│   │   ├── CheckOut/            # Checkout process
│   │   ├── ForgotPassword/      # Password recovery
│   │   ├── MyProfile/           # User profile
│   │   ├── Search/              # Search results
│   │   ├── MyList/              # Wishlist
│   │   ├── Order/               # Order history
│   │   └── NotFound/            # 404 page
│   ├── assets/                  # Static images and media
│   │   ├── banner/              # Banner images
│   │   ├── bannerV2/            # Alternative banner images
│   │   ├── footerImg/           # Footer images
│   │   ├── homeCatSlide/        # Category slider images
│   │   └── Images/              # General images
│   ├── utils/                   # Utility functions and helpers
│   ├── App.jsx                  # Root component
│   ├── App.css                  # Global styles
│   ├── index.css                # Base styles
│   ├── responsive.css           # Responsive design styles
│   ├── main.jsx                 # Application entry point
│   └── fireBase.tsx             # Firebase configuration
├── public/                      # Static public files
├── index.html                   # HTML template
├── vite.config.ts               # Vite configuration
├── eslint.config.ts             # ESLint configuration
├── package.json                 # Project dependencies
├── vercel.json                  # Vercel deployment config
└── README.md                    # This file

```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fullProject-main/Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the Frontend root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   
   The application will be available at `http://localhost:5173`

---

## 📜 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with Hot Module Replacement (HMR) for instant code updates.

### Build
```bash
npm run build
```
Builds the application for production. Output is generated in the `dist/` directory.

### Preview
```bash
npm run preview
```
Previews the production build locally.

### Lint
```bash
npm run lint
```
Runs ESLint to check code quality and style violations.

---

## 🧩 Component Documentation

### Key Components

#### Header
- Navigation bar with logo and menu
- Search functionality
- Cart and user profile icons
- Mobile responsive menu

#### Footer
- Company information
- Links to policies and pages
- Newsletter subscription
- Social media links

#### CaartPanel
- Shopping cart display
- Cart item management
- Cart summary and totals
- Checkout button

#### ProductItemView
- Product image display
- Product details and description
- Price and availability
- Add to cart functionality
- Add to wishlist option

#### CategoryCollapse
- Expandable category navigation
- Subcategory support
- Filter by category

#### HomeSlider & HomeSliderV2
- Featured product carousels
- Automatic and manual navigation
- Swiper-based implementation

---

## ⚙️ Configuration

### Vite Configuration
[vite.config.js](vite.config.js) includes:
- React plugin for JSX support
- Tailwind CSS Vite plugin
- Optimized build settings

### ESLint Configuration
[eslint.config.js](eslint.config.js) enforces:
- React best practices
- React Hooks rules
- Code quality standards

### Tailwind CSS
Global styling is configured with Tailwind CSS. Customize in `tailwind.config.ts` if it exists, or use Tailwind's `@apply` and utility classes in your CSS files.

---

## 🌐 API Integration

The frontend communicates with the backend API through Axios. Base URL is configured via environment variables.

### Common API Endpoints
- `GET /api/products` - Fetch all products
- `GET /api/products/:id` - Fetch product details
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/cart` - Add item to cart
- `GET /api/orders` - Fetch user orders
- `POST /api/checkout` - Initiate checkout

---

## 🚢 Deployment

### Vercel (Recommended)
This project is configured for Vercel deployment.

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Configure environment variables in Vercel dashboard
4. Deploy with one click

View [vercel.json](vercel.json) for deployment configuration.

### Alternative Deployment Options
- **Netlify**: Connect GitHub repo and set build command to `npm run build`
- **GitHub Pages**: Build and deploy static files
- **Docker**: Create containerized deployment

---

## 📝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

---

## 📄 License

This project is proprietary and confidential.

---

## 📞 Support

For issues and questions:
 

---

 

---

**Last Updated**: January 2026

 

