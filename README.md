# LuxeMarket E-commerce Frontend

LuxeMarket is a production-style ecommerce frontend built with React, Vite, Tailwind CSS, Zustand, Axios, React Hook Form, Yup, and React Hot Toast. It includes a polished storefront, complete checkout flow, fake authentication, user dashboard, and local admin management.

## Features

- Responsive home page with hero, categories, featured products, best sellers, offers, testimonials, and footer
- Product listing with search, category filter, price range filter, sorting, and pagination
- Product detail page with image gallery, quantity selector, wishlist, cart, and related products
- Persistent cart and wishlist using localStorage
- Checkout with validated shipping form, payment method UI, fake order creation, and order success page
- Fake user and admin authentication using localStorage
- Role-aware redirects, protected user routes, and admin-only routes
- User dashboard with profile, orders, wishlist, and saved address UI
- Admin dashboard with overview cards and chart
- Admin product management with add, edit, delete, validation, table, URL images, and upload preview
- Admin order management with order details and status updates
- Admin user management with details and block/unblock UI
- Centralized constants, route paths, services, validations, utilities, mock data, and global store

## Tech Stack

- React.js with Vite
- React Router DOM
- Tailwind CSS
- Zustand
- Axios
- React Hook Form
- Yup
- React Hot Toast
- Recharts
- Lucide React

## Folder Structure

```txt
src/
  assets/
  components/
    common/
    layout/
    product/
    cart/
    admin/
  pages/
    public/
    auth/
    user/
    admin/
  routes/
  store/
  services/
  hooks/
  utils/
  constants/
  data/
  validations/
  styles/
```

## How To Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Demo Credentials

User:

```txt
Email: user@luxemarket.com
Password: user123
```

Admin:

```txt
Email: admin@luxemarket.com
Password: admin123
```

## Main Flows

User flow:

1. Open the home page and browse featured products or categories.
2. Go to Shop, search products, filter by category or price, sort, and paginate.
3. Open a product detail page, use the image gallery, choose quantity, add to cart, or save to wishlist.
4. Register or log in as a normal user.
5. Review the cart, update quantities, and continue to protected checkout.
6. Complete shipping validation, select a payment method, place a fake order, and view the success page.
7. Open the user dashboard to see profile details, order history, wishlist, and saved addresses.

Admin flow:

1. Log in with the admin credentials.
2. Open the admin dashboard for product, order, user, and revenue metrics.
3. Add, edit, delete, and preview product images in product management.
4. View orders and update local order status.
5. View users and block or unblock accounts. The active admin account cannot block itself.

## Backend API Integration Notes

The app currently uses local mock data and a persisted Zustand store. The `src/services/api.js` file contains an Axios client configured with `VITE_API_URL`, so backend integration can be added by replacing mock reads and store mutations with real API calls.

Recommended backend endpoints:

- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`
- `POST /auth/login`
- `POST /auth/register`
- `GET /orders`
- `POST /orders`
- `PATCH /orders/:id/status`
- `GET /users`
- `PATCH /users/:id/status`

Cart and wishlist are already isolated in the store, so they can remain client-side or be synchronized with a backend later.
