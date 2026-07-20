# DaySpring

DaySpring is a modern, premium faith-based literature and spiritual resources platform. Designed to illuminate paths and inspire hearts, it serves as a digital storefront and resource center for carefully curated collections of Bibles, devotionals, children's books, and spiritual guides.

## Features & Architecture

### Public Storefront
- **Dynamic Hero Section**: Engaging landing view with ambient gradients and floating animations.
- **Curated Book Collection**: Interactive grid with filtering capabilities across multiple categories (Bibles, Children, Adults, Documentary, Devotionals).
- **About Us**: A rich narrative highlighting over 15 years of DaySpring's history, powered by dynamic database content.
- **Testimonials**: Customer reviews showcasing the community's trust.
- **Newsletter & Contact**: Built-in lead generation and user inquiry forms.

### Admin Dashboard (`/admin`)
A secure, authenticated backend management system to control the platform's content without code changes:
- **Inventory Management**: Add, edit, or remove books and their cover images.
- **Testimonials Management**: Curate and manage user reviews.
- **About Content Management**: Update the primary images and text for the public-facing About section.
- **Newsletter Subscribers**: View and manage the list of subscribed users.
- **Inquiries**: Review messages sent through the Contact form.

## Tech Stack & Insights

### Frontend: Next.js + Tailwind CSS + Framer Motion
The platform is built on Next.js utilizing the App Router for server-side rendering (SSR) and Static Site Generation (SSG), ensuring optimal SEO and incredibly fast load times. Tailwind CSS is used for rapid, utility-first styling, providing a highly custom and premium aesthetic. Micro-animations and page transitions are handled by Framer Motion, giving the interface a polished, "wow" factor.

### Backend: InsForge
[InsForge](https://insforge.app) acts as the Backend-as-a-Service (BaaS) powering DaySpring.
- **Database**: Stores books, testimonials, about page content, newsletter subscribers, and user inquiries in a PostgreSQL database accessed via the `@insforge/sdk`.
- **Storage**: Manages high-resolution images, specifically book covers and promotional media, served seamlessly to the Next.js frontend.
- **Authentication**: Secures the `/admin` routes, ensuring that only authorized personnel can make changes to the inventory and site content.

### Deployment: Vercel
The project is perfectly optimized for deployment on **Vercel**. 
- As the creators of Next.js, Vercel provides zero-configuration deployments for Next.js applications. 
- Features like Image Optimization, Edge Caching, and Serverless Functions work out-of-the-box.
- Pushing to the `main` branch on GitHub can trigger automatic preview and production deployments, making the CI/CD pipeline effortless.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables for InsForge in `.env.local`:
   ```env
   NEXT_PUBLIC_INSFORGE_URL=your_insforge_url
   NEXT_PUBLIC_INSFORGE_API_KEY=your_insforge_anon_key
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
