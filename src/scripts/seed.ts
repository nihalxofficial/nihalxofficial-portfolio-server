/**
 * Seeds MongoDB with the portfolio's real content.
 *
 * Source of truth: the original `portfolio/data/portfolio.ts` file plus the
 * approved design copy. Everything here is editable later from the dashboard —
 * this script only bootstraps the database so the public site has real content
 * on first run.
 *
 * Run with: npm run seed
 */
import mongoose from "mongoose";
import { connectDatabase, disconnectDatabase } from "../config/db";
import { AboutModel } from "../modules/about/about.model";
import { BlogPostModel } from "../modules/posts/posts.model";
import { CertificationModel } from "../modules/certifications/certifications.model";
import { EducationModel } from "../modules/education/education.model";
import { ExperienceModel } from "../modules/experience/experience.model";
import { HeroModel } from "../modules/hero/hero.model";
import { NavigationModel } from "../modules/navigation/navigation.model";
import { ProjectModel } from "../modules/projects/projects.model";
import { SectionModel } from "../modules/sections/sections.model";
import { ServiceModel } from "../modules/services/services.model";
import { SiteSettingsModel } from "../modules/settings/settings.model";
import { SkillModel } from "../modules/skills/skills.model";
import { StatisticModel } from "../modules/statistics/statistics.model";
import { TestimonialModel } from "../modules/testimonials/testimonials.model";

const showcase = (slug: string) => `/project-images/showcase/${slug}.png`;

const projects = [
  {
    title: "Sparq",
    slug: "sparq-electronics-store",
    category: "E-Commerce",
    shortDescription:
      "Multi-vendor electronics marketplace with one-checkout order splitting, loyalty points, rider delivery, vendor plans, CMS branding and five role-based dashboards.",
    description:
      "Sparq is a production-ready, multi-vendor electronics marketplace built as a decoupled Next.js 16 storefront and an Express 5 API on MongoDB. Customers browse a database-driven catalogue, compare up to three products, build one basket across multiple independent sellers, pay once, and track one order that the backend splits into per-seller fulfilment groups. The platform runs five roles - customer, vendor, rider, admin and an isolated demo admin - each with its own dashboard: sellers manage products, coupons, plans, promotions and order groups; riders accept delivery jobs, share GPS and verify door-code OTPs; admins control the catalogue, users, roles, banners, branding and financial reports. All prices, discounts, stock changes and permissions are recomputed and guarded server-side, with atomic points and coupon operations, JWKS-verified JWTs, signed document links and cron-protected jobs. A seven-sweep daily cron handles demo-data restore, subscription and promotion expiry, offer rollback, currency refresh and seller-timeout rejection, while a CMS lets the owner change logos, palettes, fonts, content and maintenance mode without a redeploy.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "Better Auth",
      "Express 5",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "Zod",
      "Recharts",
      "Leaflet",
      "jsPDF",
      "ImgBB",
      "Vercel",
      "JWT / JWKS",
    ],
    features: [
      "Core - Multi-vendor marketplace: independent shops share one storefront and one catalogue",
      "Core - One-basket checkout across several sellers, split into per-seller fulfilment groups",
      "Core - Fully database-driven catalogue, categories, banners and branding with no hardcoded content",
      "Core - Five roles: customer, vendor, rider, admin and an isolated demo admin",
      "Customer - Search, filters, sorting, pagination or infinite scroll, wishlist and 3-product comparison",
      "Customer - Cash on delivery plus simulated bKash, Rocket and Nagad wallet checkout",
      "Customer - Loyalty points earned on delivery and redeemed at checkout with Silver to Diamond tiers",
      "Customer - Live order tracking with delivery map, saved addresses and JSON data export",
      "Vendor - Custom storefront at /stores/:slug with plan limits of 10, 50 or unlimited products",
      "Vendor - Order groups with accept, process, ready, ship or reject, plus own coupons and promotions",
      "Vendor - Free, Basic and Pro subscription plans with analytics, commission tracking and exports",
      "Vendor - Cumulative vendor points ledger from plan awards, delivered units and shop position",
      "Rider - Delivery job offers, GPS location sharing, door-code OTP verification and earnings dashboard",
      "Admin - Full control of products, categories, orders, users, roles, reviews and the support inbox",
      "Admin - CMS branding with logos, fonts, eight palettes, hero banners and maintenance mode",
      "Admin - Product review desk, CSV/PDF reports, financial analytics and per-role suspension",
      "Demo admin - Same reach as a real admin, but every write is logged and reverted by the nightly sweep",
      "Security - JWTs verified against the storefront JWKS; roles are always read from the database",
      "Security - Every price, discount and total is recomputed server-side; client values are never trusted",
      "Security - Atomic stock decrements and guarded coupon writes prevent oversell and double-spend",
      "Security - Ownership checks scope reads, signed links protect documents and CRON_SECRET protects jobs",
      "Security - Account suspension cascades to the vendor shop, listings, checkout and rider state",
      "Functionality - Two-level coupon engine: store-wide and vendor-specific with usage and date limits",
      "Functionality - Seven scheduled sweeps run as one isolated daily cron job on Vercel Hobby",
      "Functionality - 38 API modules follow the same Route to Controller to Service to Repository to Model layers",
      "Functionality - Notifications and email fan-out run after the response so they never delay an order",
      "Benefits - Shoppers get one basket, one payment and one tracking page across many shops",
      "Benefits - Sellers launch a branded storefront without building or hosting one",
      "Benefits - The platform earns commission, plan fees and paid featured-placement revenue",
      "Benefits - 103 documented pages across seven areas make the whole platform easy to navigate",
    ],
    challenges:
      "Keeping a multi-vendor marketplace transactionally correct: splitting one order into seller groups while freezing commission, delivery cover and per-line cost at checkout; preventing oversell and double-spend with guarded stock and coupon writes; redeeming and reversing loyalty points atomically; recomputing every price server-side; verifying tokens from a separately deployed storefront via JWKS; and keeping a demo admin useful without letting it permanently damage live data.",
    improvements:
      "Real payment gateways such as Stripe, SSLCommerz and crypto; real-time WebSockets, live chat and push notifications; React Native apps; rate limiting, Helmet and Redis caching; Docker, Kubernetes and a CI/CD pipeline; AI product recommendations and fraud detection; and multi-currency, i18n and global shipping.",
    liveUrl: "https://sparq-flash.vercel.app/",
    sourceUrl: "https://github.com/nihalxofficial/Sparq-Electronic-store",
    documentationUrl: "https://sparq-doc.netlify.app/",
    videoUrl: "",
    thumbnailUrl: showcase("Sparq"),
    screenshots: [
      "/project-images/showcase/Sparq-storefront.png",
      "/project-images/showcase/Sparq-vendor.png",
      "/project-images/showcase/Sparq-admin.png",
    ],
    seo: {
      title: "Sparq — Multi-Vendor Electronics Marketplace",
      description:
        "Production-ready multi-vendor e-commerce platform built with Next.js 16, Express 5, MongoDB, Better Auth, loyalty points and role-based dashboards.",
    },
    isFeatured: true,
    order: 0,
  },
  {
    title: "RentEase",
    slug: "rentease-property-rental",
    category: "Property Rental",
    shortDescription:
      "Stripe-powered property rental platform with tenant, owner and admin roles.",
    description:
      "A production-ready full-stack property rental and booking platform where tenants discover and book rentals, owners manage listings and bookings, and admins moderate the marketplace through dedicated role-based dashboards.",
    techStack: ["Next.js", "MongoDB", "Stripe", "Recharts", "Redis", "Docker"],
    features: [
      "Role-based dashboards for Tenant, Owner & Admin",
      "Advanced property search, filtering, pagination and favourites",
      "Booking system with Stripe payment integration",
      "Listing management with approval workflow",
      "Owner analytics dashboard with earnings charts",
      "Review and rating system",
    ],
    challenges:
      "Secure role-based authentication, complex booking and approval workflows, Stripe integration, property moderation, backend-driven search and filtering, dashboard analytics synchronisation.",
    improvements:
      "Real-time messaging, interactive property maps, availability calendar, AI recommendations, notification center and multilingual support.",
    liveUrl: "https://rentease-flash.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/RentEase-Client",
    thumbnailUrl: showcase("RentEase"),
    isFeatured: true,
    order: 1,
  },
  {
    title: "HireLoop",
    slug: "hireloop-job-marketplace",
    category: "Job Portal",
    shortDescription: "Job marketplace connecting seekers, recruiters and administrators.",
    description:
      "A production-ready full-stack job portal connecting job seekers, recruiters and administrators through role-based dashboards, smart job search, company management, subscription billing and complete recruitment workflows.",
    techStack: ["Next.js", "Express.js", "Stripe", "MongoDB", "Recharts", "JWT"],
    features: [
      "Role-based dashboards for Seeker, Recruiter & Admin",
      "Advanced job search with filters and saved jobs",
      "Application tracking with status updates",
      "Company registration and admin approval workflow",
      "Subscription plans with Stripe payments",
      "Recruiter applicant management with email notifications",
    ],
    challenges:
      "Scaling the role-based architecture, subscription billing, company approval states, dynamic dashboard data and search performance.",
    improvements:
      "Real-time messaging, AI job recommendations, resume parsing, interview scheduling and Redis caching.",
    liveUrl: "https://hireloop-client-theta.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/HireLoop-client",
    thumbnailUrl: showcase("HireLoop"),
    isFeatured: true,
    order: 2,
  },
  {
    title: "PetNest",
    slug: "petnest-pet-adoption-platform",
    category: "Pet Adoption",
    shortDescription: "Pet adoption portal connecting shelters and owners with adopters.",
    description:
      "PetNest connects animal lovers with shelters and individual pet owners. Visitors browse available pets, view detailed profiles and submit adoption requests, while owners manage listings and incoming requests.",
    techStack: ["Next.js", "Express.js", "Node.js", "MongoDB", "JWT", "Docker"],
    features: [
      "Advanced pet browsing and search",
      "Secure authentication with persistent sessions",
      "Adoption request workflow",
      "Comprehensive owner dashboard",
      "Protected and persistent routes",
      "Adoption control logic",
    ],
    challenges:
      "Persistent authentication, protected routes without redirect loops, adoption request state handling and duplicate approval prevention.",
    improvements:
      "Role-based operations, chat, AI recommendations, wishlists, location search and payments.",
    liveUrl: "https://petnest-olive.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/PetNest-Client",
    thumbnailUrl: showcase("PetNest"),
    isFeatured: true,
    order: 3,
  },
  {
    title: "Mentora",
    slug: "mentora-lms-platform",
    category: "Learning Platform",
    shortDescription: "Learning management system with student and instructor dashboards.",
    description:
      "A full-stack Learning Management System where students browse, enroll in and track courses while instructors create and manage educational content through a modern dashboard.",
    techStack: ["Next.js", "MongoDB", "Express.js", "JWT", "Docker", "Tailwind CSS"],
    features: [
      "Role-based dashboards for students and instructors",
      "Course browsing, enrollment and progress tracking",
      "Secure authentication with JWT",
      "Course management system",
    ],
    liveUrl: "https://mentora-lms-platform.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Mentora-Client",
    thumbnailUrl: showcase("Mentora"),
    isFeatured: true,
    order: 4,
  },
  {
    title: "SunCart",
    slug: "suncart-summer-essentials-store",
    category: "E-Commerce",
    shortDescription: "Summer-focused e-commerce store with flash sales and social login.",
    description:
      "A modern summer-focused e-commerce platform featuring curated categories, flash sales, brand collections, authentication, advanced filtering and a smooth responsive shopping experience.",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB", "Better Auth", "Swiper"],
    features: [
      "Flash sales with live countdown timers",
      "Advanced search, sorting and category filtering",
      "Secure authentication with social login",
      "Responsive UI with SEO optimization",
    ],
    liveUrl: "https://a8-suncart-pi.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/A8-SunCart",
    thumbnailUrl: showcase("SunCart"),
    order: 5,
  },
  {
    title: "PixGen",
    slug: "pixgen-ai-image-gallery",
    category: "AI Gallery",
    shortDescription: "AI image gallery with dynamic categories and social authentication.",
    description:
      "A full-stack AI image gallery where users explore, filter and view high-quality AI-generated artwork with secure authentication and a responsive UI.",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB", "Better Auth", "React Icons"],
    features: [
      "Dynamic category filtering",
      "Detail pages using dynamic routing",
      "Google social login",
      "Loading and error states",
    ],
    liveUrl: "https://pixgen-wheat.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/PixGen-Ai-Image-Gallery",
    thumbnailUrl: showcase("PixGen"),
    order: 6,
  },
  {
    title: "Dragon News",
    slug: "dragon-news-portal",
    category: "News Portal",
    shortDescription: "News portal with category browsing and a live breaking-news ticker.",
    description:
      "A news portal delivering timely news with category browsing, social authentication, a live breaking news ticker and a responsive modern UI.",
    techStack: ["Next.js", "MongoDB Atlas", "DaisyUI", "Better Auth", "React Hook Form"],
    features: [
      "Category-based news browsing",
      "Live breaking news marquee",
      "Google and GitHub authentication",
      "Article ratings and view counts",
    ],
    liveUrl: "https://dragon-news-blush-eight.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Dragon-News",
    thumbnailUrl: showcase("DragonNews"),
    order: 7,
  },
  {
    title: "App Store",
    slug: "app-store-downloading-platform",
    category: "App Directory",
    shortDescription: "App directory with real-time search and install management.",
    description:
      "A responsive app store where users browse apps by category, search in real time, install or uninstall apps and manage a personal installed-apps list.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    features: [
      "Real-time app search",
      "Category-based filtering",
      "Install and uninstall management",
      "Dynamic app detail pages",
    ],
    liveUrl: "https://next-app-store-tau.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Next-app-store",
    thumbnailUrl: showcase("AppStore"),
    order: 8,
  },
  {
    title: "BookVibe",
    slug: "bookvibe-book-listing-tracking",
    category: "Reading Tracker",
    shortDescription: "Book listing and reading tracker with interactive statistics.",
    description:
      "A book listing and tracking application where users explore books, manage reading lists and visualise reading statistics through interactive charts.",
    techStack: ["React", "React Router", "DaisyUI", "Recharts"],
    features: [
      "Read list and wishlist management",
      "Interactive reading statistics",
      "Sortable books by rating and pages",
      "Detailed book information pages",
    ],
    liveUrl: "https://book-vibe-nihalxofficial.netlify.app",
    sourceUrl: "https://github.com/nihalxofficial/Book-Vibe",
    thumbnailUrl: showcase("BookVibe"),
    order: 9,
  },
  {
    title: "HomeCrew",
    slug: "homecrew-home-services-platform",
    category: "Home Services",
    shortDescription:
      "AI-powered home services marketplace where customers book verified pros and professionals generate listings with AI.",
    description:
      "HomeCrew is a full-stack home services booking platform connecting customers with verified, background-checked professionals for cleaning, repairs, pest control, painting, tutoring and installation. The Next.js client delivers category-first discovery with live service counts, search and price/rating/availability comparison, a dedicated For Pros onboarding path, reviews, testimonials, a blog and an FAQ support hub. Two server-side AI integrations set it apart: a Gemini-powered conversational advisor that diagnoses a customer's problem across multiple turns, and a Groq-powered generator that turns a rough one-line idea into a complete structured service listing. A third Groq endpoint matches problem descriptions to the platform's real categories. All AI calls run through the Express API so provider keys never reach the browser, and every backend feature follows a Route to Controller to Service to Repository to Model layered architecture.",
    techStack: [
      "Next.js",
      "TypeScript",
      "HeroUI",
      "Tailwind CSS",
      "Better Auth",
      "Express.js",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "Google Gemini",
      "Groq",
      "JWT",
      "Vercel",
    ],
    features: [
      "Gemini-powered conversational AI advisor for diagnosing home problems",
      "Groq-powered AI service listing generator for professionals",
      "AI service matcher that classifies problems against real categories",
      "Category-based browsing with live per-category service counts",
      "Search and compare pros by price, rating and real-time availability",
      "Dedicated For Pros onboarding and listing flow",
      "Verified, background-checked pros with a satisfaction guarantee",
      "Reviews, testimonials, blog content hub and FAQ support center",
      "Newsletter subscription and a dual-sided marketplace experience",
    ],
    challenges:
      "Keeping two AI providers server-side behind a typed Express API, handling stateless multi-turn chat history for Gemini, generating structured JSON listings that stay consistent with existing MongoDB categories, and matching free-form customer problems to the platform's real service taxonomy without exposing provider keys to the client.",
    improvements:
      "Real-time booking availability, in-app payments and escrow, professional dashboards, customer-pro messaging, geolocation-based search, review moderation and admin analytics.",
    liveUrl: "https://homecrew-rosy.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/HomeCrew-Home-Services-Platform",
    thumbnailUrl: showcase("HomeCrew"),
    screenshots: [
      "/project-images/showcase/HomeCrew-home.png",
      "/project-images/showcase/HomeCrew-services.png",
      "/project-images/showcase/HomeCrew-advisor.png",
    ],
    seo: {
      title: "HomeCrew — Home Services Booking Platform",
      description:
        "AI-powered home services marketplace built with Next.js, Better Auth, Express, MongoDB, Google Gemini and Groq.",
    },
    isFeatured: false,
    order: 10,
  },
  {
    title: "Stash",
    slug: "stash-online-gaming-site",
    category: "Full-Stack System",
    shortDescription:
      "Full-stack game discovery and download platform with better-auth Google login, cross-service JWT verification, an admin upload dashboard and Cloudinary-backed file delivery.",
    description:
      "Stash is a full-stack game discovery and downloading platform built as two independently deployable services: a Next.js 16 App Router client and a standalone Express + MongoDB REST API. The client owns browsing and searching games, email/password and Google authentication through better-auth, a protected admin dashboard for deploying new game listings, and the download flow itself. Authentication is issued client-side by better-auth's JWT plugin and every protected backend request is independently verified by the Express API against the client's live JWKS endpoint, so the two services never share a session store. Game installer files are buffered in memory by multer and streamed directly to Cloudinary instead of touching the serverless filesystem, while downloads redirect straight to the Cloudinary URL. Backend features such as games, users, reviews and download history follow the same Model to Repository to Service to Controller to Routes layered pipeline.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "HeroUI",
      "Tailwind CSS",
      "Better Auth",
      "Google OAuth",
      "Framer Motion",
      "Embla Carousel",
      "Recharts",
      "Express.js",
      "Node.js",
      "MongoDB Atlas",
      "Mongoose",
      "Cloudinary",
      "Multer",
      "JWT / JWKS",
    ],
    features: [
      "Email/password and one-click Google login via better-auth",
      "Cross-service JWT issuance with JWKS-based zero-trust verification",
      "Admin dashboard for uploading game metadata, thumbnails, gallery images and installer files",
      "Popup-blocker-resilient download flow that opens the tab synchronously before the async auth check",
      "Server Actions API layer that keeps bearer tokens out of the browser network tab",
      "Backend-driven search and filtering by title, genre and platform",
      "Cloudinary-backed file delivery with multer in-memory uploads for serverless safety",
      "Atomic download counters and per-user download history tracking",
      "Layered Model to Repository to Service to Controller architecture across every backend module",
      "Animated cyberpunk UI with Framer Motion, Embla Carousel and marquee tickers",
    ],
    challenges:
      "Building cross-service authentication where the Next.js frontend issues JWTs and a separate Express API verifies them against a live JWKS endpoint, handling serverless-safe file uploads without local disk, keeping the download flow reliable against real popup blockers and network latency, and enforcing one consistent layered architecture across every backend module without duplicating query logic.",
    improvements:
      "Adding a wishlist and favourites UI, switching to signed short-lived download links instead of query-string tokens, building a comment system on game pages, adding a user profile with download history, enforcing role and ownership checks on update/delete routes, and rate limiting the write endpoints.",
    liveUrl: "https://stash-pied-chi.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Stash-Online-Gaming-Site",
    thumbnailUrl: showcase("Stash"),
    screenshots: [
      "/project-images/showcase/Stash-home.png",
      "/project-images/showcase/Stash-browse.png",
      "/project-images/showcase/Stash-details.png",
    ],
    seo: {
      title: "Stash — Online Gaming Site | Full-Stack Game Platform",
      description:
        "Full-stack game discovery and downloading platform built with Next.js 16, better-auth, Express, MongoDB Atlas and Cloudinary.",
    },
    isFeatured: true,
    order: 11,
  },
];

const skills: Array<{
  name: string;
  category: string;
  icon: string;
  brandColor: string;
  proficiency: string;
  order: number;
}> = [
  { name: "React", category: "Tech Stack", icon: "SiReact", brandColor: "#61DAFB", proficiency: "advanced", order: 1 },
  { name: "Next.js", category: "Tech Stack", icon: "SiNextdotjs", brandColor: "#FFFFFF", proficiency: "expert", order: 2 },
  { name: "TypeScript", category: "Tech Stack", icon: "SiTypescript", brandColor: "#3178C6", proficiency: "advanced", order: 3 },
  { name: "JavaScript", category: "Tech Stack", icon: "SiJavascript", brandColor: "#F7DF1E", proficiency: "expert", order: 4 },
  { name: "Node.js", category: "Tech Stack", icon: "SiNodedotjs", brandColor: "#339933", proficiency: "advanced", order: 5 },
  { name: "Express", category: "Tech Stack", icon: "SiExpress", brandColor: "#C0C0C0", proficiency: "advanced", order: 6 },
  { name: "MongoDB", category: "Tech Stack", icon: "SiMongodb", brandColor: "#47A248", proficiency: "advanced", order: 7 },
  { name: "PostgreSQL", category: "Tech Stack", icon: "SiPostgresql", brandColor: "#4169E1", proficiency: "advanced", order: 8 },
  { name: "Prisma", category: "Tech Stack", icon: "SiPrisma", brandColor: "#5A67D8", proficiency: "familiar", order: 9 },
  { name: "Tailwind CSS", category: "Tech Stack", icon: "SiTailwindcss", brandColor: "#38BDF8", proficiency: "expert", order: 10 },
  { name: "HeroUI", category: "Tech Stack", icon: "SiHeroui", brandColor: "#005BC6", proficiency: "advanced", order: 11 },
  { name: "Socket.IO", category: "Tech Stack", icon: "SiSocketdotio", brandColor: "#25C2A0", proficiency: "familiar", order: 12 },
  { name: "Go", category: "Tech Stack", icon: "SiGo", brandColor: "#00ADD8", proficiency: "learning", order: 13 },
  { name: "Redis", category: "Tech Stack", icon: "SiRedis", brandColor: "#DC382D", proficiency: "familiar", order: 14 },
  { name: "Docker", category: "Tech Stack", icon: "SiDocker", brandColor: "#2496ED", proficiency: "advanced", order: 15 },
  { name: "Git", category: "Tech Stack", icon: "SiGit", brandColor: "#F05032", proficiency: "expert", order: 16 },
  { name: "Linux", category: "Tech Stack", icon: "SiLinux", brandColor: "#FCC624", proficiency: "familiar", order: 17 },
  { name: "Postman", category: "Tech Stack", icon: "SiPostman", brandColor: "#FF6C37", proficiency: "expert", order: 18 },
  { name: "Figma", category: "Other Tools", icon: "SiFigma", brandColor: "#F24E1E", proficiency: "advanced", order: 2 },
  { name: "GitHub", category: "Other Tools", icon: "SiGithub", brandColor: "#FFFFFF", proficiency: "expert", order: 3 },
  { name: "Vercel", category: "Other Tools", icon: "SiVercel", brandColor: "#FFFFFF", proficiency: "advanced", order: 4 },
  { name: "Render", category: "Other Tools", icon: "SiRender", brandColor: "#46E3B7", proficiency: "advanced", order: 5 },
  { name: "Neon", category: "Other Tools", icon: "SiNeon", brandColor: "#00E5BF", proficiency: "familiar", order: 6 },
  { name: "Docker Hub", category: "Other Tools", icon: "SiDocker", brandColor: "#2496ED", proficiency: "advanced", order: 7 },
];

const services = [
  {
    title: "Full-Stack Development",
    description:
      "End-to-end product development with React, Next.js and Node — performance-first, accessible and maintainable.",
    icon: "Code2",
    order: 1,
  },
  {
    title: "REST & API Engineering",
    description:
      "Layered Express APIs with validation, authentication, rate limiting and predictable response contracts.",
    icon: "Server",
    order: 2,
  },
  {
    title: "Database Design",
    description:
      "MongoDB and PostgreSQL schema design with indexing, aggregation pipelines and sensible data modelling.",
    icon: "Database",
    order: 3,
  },
  {
    title: "Performance Tuning",
    description:
      "Core Web Vitals, bundle splitting, caching and image optimization to keep interfaces fast.",
    icon: "Gauge",
    order: 4,
  },
  {
    title: "Responsive Interfaces",
    description:
      "Mobile-first layouts with a consistent design system across desktop, tablet and phone.",
    icon: "Smartphone",
    order: 5,
  },
  {
    title: "Docker & Deployment",
    description:
      "Production Docker images, compose orchestration and CI-friendly environment configuration.",
    icon: "Container",
    order: 6,
  },
];

async function seed() {
  await connectDatabase();
  // eslint-disable-next-line no-console
  console.log("[seed] connected");

  // The dashboard owns this data now, so the seed refuses to overwrite it
  // unless the operator explicitly asks for a reset.
  const reset = process.argv.includes("--reset");
  if (!reset) {
    const existing = await SiteSettingsModel.countDocuments();
    if (existing > 0) {
      // eslint-disable-next-line no-console
      console.warn(
        "[seed] content already exists — nothing was deleted.\n" +
          "       Re-run with `npm run seed -- --reset` to replace it.",
      );
      await mongoose.connection.close();
      return;
    }
  }

  await Promise.all([
    HeroModel.deleteMany({}),
    AboutModel.deleteMany({}),
    StatisticModel.deleteMany({}),
    SkillModel.deleteMany({}),
    ServiceModel.deleteMany({}),
    ProjectModel.deleteMany({}),
    ExperienceModel.deleteMany({}),
    EducationModel.deleteMany({}),
    CertificationModel.deleteMany({}),
    NavigationModel.deleteMany({}),
    SectionModel.deleteMany({}),
    SiteSettingsModel.deleteMany({}),
    BlogPostModel.deleteMany({}),
    TestimonialModel.deleteMany({}),
  ]);

  await HeroModel.create({
    key: "main",
    greeting: "Hi, I'm",
    name: "Md. Nihal Uddin",
    highlightedName: "Bijoy",
    role: "Full-Stack Developer & Problem Solver",
    description:
      "I build modern web applications with clean code, beautiful UI and a passion for learning. Turning ideas into real-world products is what drives me.",
    availability: { label: "Available for remote work", isAvailable: true },
    primaryCta: { label: "View My Projects", href: "#projects" },
    secondaryCta: { label: "Download CV", href: "/Nihal_Full_Stack_Developer_Resume.pdf" },
    portraitUrl: "/portfolio/bijoy.png",
    // The role line is a typewriter — these phrases cycle in the hero banner.
    // Editable in the dashboard (Hero section). `prefix` is unused now.
    rotator: {
      prefix: "",
      lines: [
        "Full-Stack Developer & Problem Solver",
        "MERN & Next.js Developer",
        "UI-focused Web Engineer",
        "Backend & API Builder",
      ],
    },
    tagline: "Better Code, Better Tomorrow",
    order: 1,
  });

  await AboutModel.create({
    key: "main",
    label: "About Me",
    heading: "Who Am I?",
    paragraphs: [
      "I'm a Diploma student and a passionate web developer with experience in modern technologies. I enjoy solving problems, creating useful digital products, and constantly improving my skills.",
      "Currently, I'm working as a Frontend Developer Intern at bdsoft.org, and I'm always open to new opportunities, challenges and collaborations.",
    ],
    codeCard: {
      name: "Md. Nihal Uddin Bijoy",
      role: "Full-Stack Developer",
      location: "Mirsarai, Chattogram",
      education: "Diploma",
      experience: "Intern @ bdsoft.org",
      passion: ["Code", "Learn", "Build", "Grow"],
    },
    highlights: [
      { icon: "MapPin", label: "Location", value: "Mirsarai, Chattogram, Bangladesh" },
      { icon: "Mail", label: "Email", value: "mdnihaluddinbijoy@gmail.com" },
      { icon: "CircleDot", label: "Status", value: "Open to offers / Ready to interview" },
      { icon: "Laptop", label: "Work mode", value: "Remote work preferred (No onsite)" },
    ],
    signature: "Small steps, big dreams",
    order: 1,
  });

  await StatisticModel.insertMany([
    { value: "5+", label: "Projects Completed", description: "Shipped end to end", icon: "FolderCode", order: 1 },
    { value: "100+", label: "Hours of Learning", description: "Structured practice", icon: "Zap", order: 2 },
    { value: "∞", label: "Learning Never Stops", description: "Still a work in progress", icon: "Infinity", order: 3 },
  ]);

  await SkillModel.insertMany(skills);
  await ServiceModel.insertMany(services);
  await ProjectModel.insertMany(projects.map((project) => ({ ...project, isPublished: true })));

  await ExperienceModel.insertMany([
    {
      organization: "bdsoft.org",
      role: "Frontend Developer Intern",
      employmentType: "Internship",
      location: "Remote / Hybrid",
      startDate: "Jul 25, 2026",
      endDate: "Oct 25, 2026",
      isCurrent: true,
      status: "current",
      description:
        "Building production frontend features with React and Next.js, working alongside the product team on real client interfaces.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      order: 1,
    },
    {
      organization: "Feni Polytechnic Institute",
      role: "Mentor · FPI Computer Club",
      employmentType: "Mentorship",
      location: "Feni, Bangladesh",
      startDate: "Jan 2026",
      endDate: "Jun 2026",
      isCurrent: false,
      status: "completed",
      description:
        "Mentored fellow students through problem solving in Python, running hands-on sessions and reviewing members' code for the club.",
      technologies: ["Python", "Problem Solving", "Data Structures", "Git"],
      order: 2,
    },
  ]);

  await EducationModel.insertMany([
    {
      degree: "Diploma in Computer Science & Technology",
      institution: "Feni Polytechnic Institute",
      field: "Computer Science",
      period: "2025 – Present",
      description:
        "Studying core computer science with a focus on programming fundamentals, database systems and networking.",
      highlights: [
        "Web Development",
        "Database Management",
        "Computer Fundamentals",
        "Software Engineering",
      ],
      icon: "GraduationCap",
      order: 1,
    },
    {
      degree: "Complete Web Development",
      institution: "Programming Hero",
      field: "Full-Stack Development",
      period: "2026",
      description:
        "Comprehensive full-stack program covering React, Next.js, Node.js, databases and deployment.",
      icon: "BookOpen",
      order: 2,
    },
    {
      degree: "SSC — Science",
      institution: "J.B. High School",
      field: "Science",
      period: "2012 – 2016",
      description:
        "Completed SSC in the Science group with a foundation in mathematics, physics and chemistry.",
      icon: "School",
      order: 3,
    },
  ]);

  await CertificationModel.insertMany([
    { title: "Complete Web Development", issuer: "Programming Hero", year: "2026", icon: "LaptopCode", accentColor: "#3b82f6", order: 1 },
    { title: "Crash Course on Python", issuer: "Coursera", year: "2025", icon: "Code2", accentColor: "#3776AB", order: 2 },
    { title: "Database & SQL", issuer: "Coursera", year: "2025", icon: "Database", accentColor: "#f97316", order: 3 },
    { title: "Cyber Security & Professionals", issuer: "Web Origin", year: "2024", icon: "ShieldCheck", accentColor: "#22c55e", order: 4 },
    { title: "Web Design & Development", issuer: "DreamLand IT Institute", year: "2023", icon: "Paintbrush", accentColor: "#ec4899", order: 5 },
    { title: "Computer Office Application", issuer: "Post Office", year: "2022", icon: "Monitor", accentColor: "#0ea5e9", order: 6 },
  ]);

  await NavigationModel.insertMany([
    // isPrimary = pinned to the mobile bottom dock; the rest live in "More".
    // These five are the published navigation the design shows out of the box;
    // the rest ship hidden so the Navigation Manager can toggle them back on.
    { label: "Home", href: "#hero", icon: "Home", order: 1, isPrimary: true },
    { label: "About", href: "#about", icon: "User", order: 2 },
    { label: "Skills", href: "#skills", icon: "Wrench", order: 3 },
    { label: "Showcase", href: "#showcase", icon: "Rocket", order: 4, isPrimary: true },
    { label: "Contact", href: "#contact", icon: "Mail", order: 5, isPrimary: true },
    { label: "Projects", href: "#projects", icon: "FolderKanban", order: 6, isPrimary: true, isVisible: false },
    { label: "Experience", href: "#journey", icon: "Briefcase", order: 7, isVisible: false },
    { label: "Education", href: "#education", icon: "GraduationCap", order: 8, isVisible: false },
    { label: "Blog", href: "#blog", icon: "Newspaper", order: 9, isVisible: false },
  ]);

  await SectionModel.insertMany([
    { key: "hero", label: "Home", heading: "Hero", order: 1, isVisible: true },
    { key: "about", label: "About Me", heading: "Who Am I?", order: 2, isVisible: true },
    { key: "stats", label: "Numbers Speak", heading: "Numbers Speak", items: ["Get a full-time remote job", "Master DSA & System Design", "Contribute to open source", "Build something meaningful"], order: 3, isVisible: true },
    { key: "services", label: "Services", heading: "What I Do", order: 4, isVisible: true },
    { key: "skills", label: "Skills & Tools", heading: "Skills & Technologies", order: 5, isVisible: true },
    { key: "projects", label: "Projects", heading: "Featured Projects", order: 6, isVisible: true },
    { key: "showcase", label: "Showcase", heading: "Project Showcase", order: 7, isVisible: true },
    { key: "journey", label: "Experience", heading: "My Journey", order: 8, isVisible: true },
    { key: "education", label: "Education", heading: "Academic Background", order: 9, isVisible: true },
    { key: "certifications", label: "Certifications", heading: "Certifications", order: 10, isVisible: false },
    { key: "testimonials", label: "Testimonials", heading: "What People Say", order: 11, isVisible: false },
    { key: "blog", label: "Blog", heading: "Writing", order: 12, isVisible: false },
    { key: "contact", label: "Get In Touch", heading: "Let's Build Something Great Together", order: 13, isVisible: true },
  ]);

  await SiteSettingsModel.create({
    key: "main",
    siteName: "Md. Nihal Uddin Bijoy",
    siteUrl: "https://nihalxofficial.vercel.app",
    metaTitle: "Md. Nihal Uddin Bijoy — Full-Stack Developer",
    metaDescription:
      "Full-Stack Developer building modern web applications with React, Next.js, Node.js and MongoDB.",
    keywords: [
      "Md Nihal Uddin",
      "nihalxofficial",
      "Full-Stack Developer",
      "MERN Stack Developer",
      "Next.js Developer",
      "React",
      "Node.js",
      "MongoDB",
    ],
    ogImageUrl: "/og-image.jpg",
    branding: {
      navLogoLight: "",
      navLogoDark: "",
      footerLogoLight: "",
      footerLogoDark: "",
      // Empty favicon lets the tab show the generated mark tile ("NB").
      faviconUrl: "",
      logoAlt: "Md. Nihal Uddin Bijoy",
      mark: "NB",
      wordmark: "nihalxofficial",
    },
    typography: {
      sans: "outfit",
      display: "space-grotesk",
      mono: "jetbrains-mono",
    },
    contact: {
      email: "mdnihaluddinbijoy@gmail.com",
      location: "Mirsarai, Chattogram, Bangladesh",
      availability: "Open to offers / Ready to interview",
      // Empty coordinates make the contact map geocode the location text.
      mapLat: "",
      mapLng: "",
      mapZoom: 12,
      mapEmbedUrl: "",
    },
    socialLinks: [
      { platform: "GitHub", url: "https://github.com/nihalxofficial", icon: "Github" },
      { platform: "LinkedIn", url: "https://www.linkedin.com/in/md-nihal-uddin/", icon: "Linkedin" },
      { platform: "Docker Hub", url: "https://hub.docker.com/u/nihalxofficial", icon: "Container" },
      // Extra profiles: edit or add more from Control Centre → Site settings.
      // { platform: "Facebook", url: "", icon: "SiFacebook" },
      // { platform: "Twitter / X", url: "", icon: "SiX" },
      // { platform: "WhatsApp", url: "", icon: "SiWhatsapp" },
      // { platform: "Discord", url: "", icon: "SiDiscord" },
      // { platform: "LeetCode", url: "", icon: "SiLeetcode" },
      // { platform: "Stack Overflow", url: "", icon: "SiStackoverflow" },
    ],
    resumeUrl: "/Nihal_Full_Stack_Developer_Resume.pdf",
  });

  const counts = {
    hero: await HeroModel.countDocuments(),
    projects: await ProjectModel.countDocuments(),
    skills: await SkillModel.countDocuments(),
    experience: await ExperienceModel.countDocuments(),
    education: await EducationModel.countDocuments(),
    certifications: await CertificationModel.countDocuments(),
    sections: await SectionModel.countDocuments(),
  };

  // eslint-disable-next-line no-console
  console.log("[seed] done:", counts);

  await disconnectDatabase();
  await mongoose.connection.close();
}

seed().catch(async (error) => {
  // eslint-disable-next-line no-console
  console.error("[seed] failed:", error);
  await mongoose.connection.close().catch(() => undefined);
  process.exit(1);
});
