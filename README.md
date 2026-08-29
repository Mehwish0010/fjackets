# Letover - Premium Leather Jackets & Outerwear

**Letover** is a full-stack e-commerce platform for premium leather jackets and outerwear, built with modern web technologies.

## What's Inside

- **Product Catalog** — Browse men's and women's leather jackets, coats, and blazers with dynamic filtering, search, and categories
- **Product Pages** — Detailed views with image galleries, size selection, customer reviews, and related products
- **Shopping Cart & Wishlist** — Add items, manage quantities, save favorites
- **Secure Checkout** — Two payment options: **Stripe (Card)** and **Cash on Delivery (COD)**
- **Discount Codes** — Apply promo codes at checkout for instant savings
- **Admin Dashboard** — Manage products, orders, discounts, sales reports, and customer data
- **Order Tracking** — Track order status from pending to delivered
- **WhatsApp Support** — Floating button for instant customer communication
- **Fully Responsive** — Works seamlessly on mobile, tablet, and desktop

## Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **CMS & Database**: Sanity CMS
- **Payments**: Stripe
- **Hosting**: Vercel

## Live Site

[https://letover.vercel.app](https://letover.vercel.app)

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/Mehwish0010/fjackets.git
cd my-fjackets
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file with the following variables:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-09-10
SANITY_API_WRITE_TOKEN=your_write_token
STRIPE_SECRET_KEY=your_stripe_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
ADMIN_SECRET=your_admin_secret
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.
