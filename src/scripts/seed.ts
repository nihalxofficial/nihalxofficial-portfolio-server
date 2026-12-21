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
import { CategoryModel } from "../modules/categories/categories.model";
import { DEFAULT_CATEGORIES } from "../modules/projects/categories";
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
    categories: ["E-Commerce", "Marketplace", "Dashboard"],
    shortDescription:
      "Multi-vendor electronics marketplace with one-checkout order splitting, loyalty points, rider delivery, vendor plans, CMS branding and five role-based dashboards.",
    description:
      "A multi-vendor electronics marketplace where customers shop across independent sellers in one basket, pay once and track split fulfilment, with role-based dashboards for customers, vendors, riders and admins.",
    techStack: [
      "Next.js 16 + React 19 + TypeScript",
      "Express 5 + Node.js + MongoDB",
      "Better Auth + JWT / JWKS",
      "Tailwind CSS + HeroUI",
      "Leaflet GPS + Door-code OTP",
      "Cron Jobs + CSV/PDF Reports",
    ],
    features: [
      "Customer storefront: database catalogue, search/filter, wishlist, 3-product compare, COD + wallet checkout, live tracking",
      "Vendor shops: own storefront, products, coupons/promotions, Free/Basic/Pro plans, order-group fulfilment and analytics",
      "Rider delivery: job offers, GPS location sharing, door-code OTP verification and earnings dashboard",
      "Admin + demo admin: catalogue, users/roles, reviews, support inbox, CMS branding/banners and maintenance mode",
      "One-basket checkout split per seller, loyalty points with tiers, coupons and vendor points ledger",
      "Security & automation: JWKS-verified JWT, server-recomputed totals/stock, signed links, nightly cron sweeps and financial reports",
    ],
    challenges:
      "Splitting one order across vendors while keeping prices, stock, coupons and loyalty points correct, coordinating vendor fulfilment and rider delivery with GPS and door-code OTP, with every total recomputed and guarded server-side.",
    improvements:
      "Real payment gateways, real-time chat and push notifications, mobile apps, Redis caching, CI/CD and AI product recommendations.",
    liveUrl: "https://sparq-flash.vercel.app/",
    sourceUrl: "https://github.com/nihalxofficial/Sparq-Electronic-store",
    downloadUrl: "",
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
    category: "Marketplace",
    categories: ["Marketplace", "Platform", "Dashboard"],
    shortDescription:
      "Stripe-powered property rental platform with tenant, owner and admin roles.",
    description:
      "A property rental marketplace where tenants search, favourite and book verified rentals with Stripe payments, owners manage listings and earnings, and admins moderate properties, users and bookings.",
    techStack: [
      "Next.js + React + TypeScript",
      "Node.js + Express.js API",
      "MongoDB + Mongoose",
      "Stripe Payments",
      "Recharts Analytics + Redis Cache",
      "Docker + Tailwind CSS",
    ],
    features: [
      "Tenant: advanced property search, filters, pagination, favourites and booking flow",
      "Owner: listing management, booking approvals and earnings analytics dashboard",
      "Admin: marketplace moderation, property approval and user management",
      "Stripe-powered booking payments with secure checkout",
      "Reviews and ratings for properties and rental experience",
      "Role-based dashboards with protected routes for tenant, owner and admin",
    ],
    challenges:
      "Secure role-based authentication, complex booking and approval workflows, Stripe payment integration, property moderation, backend-driven search and filtering, and keeping dashboard analytics in sync.",
    improvements:
      "Real-time messaging, interactive property maps, availability calendar, AI recommendations, notification center and multilingual support.",
    liveUrl: "https://rentease-flash.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/RentEase-Client",
    downloadUrl: "",
    thumbnailUrl: showcase("RentEase"),
    isFeatured: true,
    order: 1,
  },
  {
    title: "HireLoop",
    slug: "hireloop-job-marketplace",
    category: "Marketplace",
    categories: ["Marketplace", "Platform", "Dashboard"],
    shortDescription: "Job marketplace connecting seekers, recruiters and administrators.",
    description:
      "A job marketplace where seekers search and track applications, recruiters manage companies and applicants, and admins approve companies and subscriptions through role-based dashboards.",
    techStack: [
      "Next.js + React + TypeScript",
      "Express.js + Node.js API",
      "MongoDB + Mongoose",
      "Stripe Subscriptions",
      "JWT Authentication",
      "Recharts + Tailwind CSS",
    ],
    features: [
      "Job seeker: advanced job search, filters, saved jobs and application tracking",
      "Recruiter: company profile, job posting and applicant management",
      "Admin: company approval, user management and platform moderation",
      "Subscription plans with Stripe billing for recruiters",
      "Application status updates with email notifications",
      "Role-based dashboards for seeker, recruiter and admin",
    ],
    challenges:
      "Scaling the role-based architecture, subscription billing states, company approval workflow, dynamic dashboard data and keeping job search fast with filters.",
    improvements:
      "Real-time messaging, AI job recommendations, resume parsing, interview scheduling and Redis caching.",
    liveUrl: "https://hireloop-client-theta.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/HireLoop-client",
    downloadUrl: "",
    thumbnailUrl: showcase("HireLoop"),
    isFeatured: true,
    order: 2,
  },
  {
    title: "PetNest",
    slug: "petnest-pet-adoption-platform",
    category: "Marketplace",
    categories: ["Marketplace", "Platform"],
    shortDescription: "Pet adoption portal connecting shelters and owners with adopters.",
    description:
      "A pet adoption platform where visitors browse and search pets, view detailed profiles and submit adoption requests, while shelters and owners manage listings and incoming requests.",
    techStack: [
      "Next.js + React + TypeScript",
      "Express.js + Node.js API",
      "MongoDB + Mongoose",
      "JWT Authentication",
      "Tailwind CSS UI",
      "Docker Deployment",
    ],
    features: [
      "Browse and search available pets with detailed pet profiles",
      "Adoption request workflow from request to owner approval",
      "Owner dashboard for pet listings and incoming requests",
      "Secure authentication with persistent sessions",
      "Protected routes without redirect loops",
      "Adoption control logic preventing duplicate approvals",
    ],
    challenges:
      "Persistent authentication, protected routes without redirect loops, adoption request state handling and preventing duplicate approvals for the same pet.",
    improvements:
      "Role-based operations, chat, AI recommendations, wishlists, location search and payments.",
    liveUrl: "https://petnest-olive.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/PetNest-Client",
    downloadUrl: "",
    thumbnailUrl: showcase("PetNest"),
    isFeatured: true,
    order: 3,
  },
  {
    title: "Mentora",
    slug: "mentora-lms-platform",
    category: "Platform",
    categories: ["Platform", "Dashboard"],
    shortDescription: "Learning management system with student and instructor dashboards.",
    description:
      "A learning management system where students browse, enroll in and track course progress, while instructors create, publish and manage courses through a modern dashboard.",
    techStack: [
      "Next.js + React + TypeScript",
      "Express.js + Node.js API",
      "MongoDB + Mongoose",
      "JWT Authentication",
      "Tailwind CSS UI",
      "Docker Deployment",
    ],
    features: [
      "Student: browse courses, enroll and track learning progress",
      "Instructor: create, edit and manage course content",
      "Role-based dashboards for students and instructors",
      "Secure JWT authentication with protected routes",
      "Course catalogue with structured course details",
      "Responsive modern UI for learning on any device",
    ],
    challenges:
      "Role-based access for students and instructors, enrollment and progress state handling, and keeping course management simple through the instructor dashboard.",
    improvements:
      "Video lessons, quizzes and certificates, payment for paid courses, instructor analytics and discussion forums.",
    liveUrl: "https://mentora-lms-platform.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Mentora-Client",
    downloadUrl: "",
    thumbnailUrl: showcase("Mentora"),
    isFeatured: true,
    order: 4,
  },
  {
    title: "SunCart",
    slug: "suncart-summer-essentials-store",
    category: "E-Commerce",
    categories: ["E-Commerce", "Platform"],
    shortDescription: "Summer-focused e-commerce store with flash sales and social login.",
    description:
      "A summer essentials e-commerce store with curated categories, flash sales, brand collections, advanced filtering and social login for a smooth responsive shopping experience.",
    techStack: [
      "Next.js + React + TypeScript",
      "MongoDB Product Data",
      "Better Auth + Social Login",
      "Tailwind CSS UI",
      "Swiper Carousels",
      "SEO + Responsive Design",
    ],
    features: [
      "Curated summer categories and brand collections",
      "Flash sales with live countdown timers",
      "Advanced search, sorting and category filtering",
      "Secure authentication with social login",
      "Product detail pages with responsive shopping UI",
      "SEO-optimized pages with smooth Swiper carousels",
    ],
    challenges:
      "Keeping flash-sale countdowns and product filtering fast and accurate, social login integration, and a responsive storefront that stays smooth on mobile.",
    improvements:
      "Cart and checkout with payments, wishlist, order tracking, admin product management and personalized recommendations.",
    liveUrl: "https://a8-suncart-pi.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/A8-SunCart",
    downloadUrl: "",
    thumbnailUrl: showcase("SunCart"),
    order: 5,
  },
  {
    title: "PixGen",
    slug: "pixgen-ai-image-gallery",
    category: "AI",
    categories: ["AI", "Platform"],
    shortDescription: "AI image gallery with dynamic categories and social authentication.",
    description:
      "An AI image gallery where users explore, filter by category and view high-quality AI-generated artwork in detail, with Google social login and a responsive interface.",
    techStack: [
      "Next.js + React + TypeScript",
      "MongoDB Gallery Data",
      "Better Auth + Google Login",
      "Tailwind CSS UI",
      "React Icons",
      "Dynamic Routing + SEO",
    ],
    features: [
      "Explore high-quality AI-generated artwork gallery",
      "Dynamic category filtering for artwork discovery",
      "Detail pages with dynamic routing for each artwork",
      "Google social login with secure authentication",
      "Loading and error states for smooth browsing",
      "Responsive UI across mobile, tablet and desktop",
    ],
    challenges:
      "Dynamic category filtering with fast gallery loading, social authentication flow, and clean loading and error states for image-heavy pages.",
    improvements:
      "AI image generation, favourites and collections, user uploads, search by prompt and download options.",
    liveUrl: "https://pixgen-wheat.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/PixGen-Ai-Image-Gallery",
    downloadUrl: "",
    thumbnailUrl: showcase("PixGen"),
    order: 6,
  },
  {
    title: "Dragon News",
    slug: "dragon-news-portal",
    category: "Content",
    categories: ["Content", "Platform"],
    shortDescription: "News portal with category browsing and a live breaking-news ticker.",
    description:
      "A news portal with category-based browsing, live breaking-news ticker, article ratings and view counts, and Google or GitHub social authentication in a responsive interface.",
    techStack: [
      "Next.js + React + TypeScript",
      "MongoDB Atlas News Data",
      "Better Auth + Social Login",
      "DaisyUI + Tailwind CSS",
      "React Hook Form",
      "Responsive News UI",
    ],
    features: [
      "Category-based news browsing with article listings",
      "Live breaking news marquee ticker",
      "Google and GitHub social authentication",
      "Article detail pages with ratings and view counts",
      "Form handling with React Hook Form",
      "Responsive modern UI for daily news reading",
    ],
    challenges:
      "Category-wise news organization, live ticker updates without layout breakage, and social authentication with protected article interactions.",
    improvements:
      "Admin news publishing panel, comments, bookmarks, search, newsletter and push notifications for breaking news.",
    liveUrl: "https://dragon-news-blush-eight.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Dragon-News",
    downloadUrl: "",
    thumbnailUrl: showcase("DragonNews"),
    order: 7,
  },
  {
    title: "App Store",
    slug: "app-store-downloading-platform",
    category: "Platform",
    categories: ["Platform", "Marketplace"],
    shortDescription: "App directory with real-time search and install management.",
    description:
      "An app directory where users browse apps by category, search in real time, view app details, and install or uninstall apps while managing a personal installed-apps list.",
    techStack: [
      "Next.js + React + TypeScript",
      "Tailwind CSS UI",
      "Real-time Search + Filters",
      "Dynamic App Routing",
      "Installed Apps State",
      "Vercel Deployment",
    ],
    features: [
      "Browse apps by category with a clean directory layout",
      "Real-time search across the app catalogue",
      "Category-based filtering for app discovery",
      "Install and uninstall management per app",
      "Personal installed-apps list management",
      "Dynamic app detail pages with app information",
    ],
    challenges:
      "Real-time search and filtering performance, install state consistency across pages, and dynamic routing for individual app detail views.",
    improvements:
      "User accounts with synced installs, app ratings and reviews, developer submissions and download analytics.",
    liveUrl: "https://next-app-store-tau.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Next-app-store",
    downloadUrl: "",
    thumbnailUrl: showcase("AppStore"),
    order: 8,
  },
  {
    title: "BookVibe",
    slug: "bookvibe-book-listing-tracking",
    category: "Platform",
    categories: ["Platform", "Dashboard"],
    shortDescription: "Book listing and reading tracker with interactive statistics.",
    description:
      "A book listing and reading tracker where users explore books, manage read lists and wishlists, sort by rating or pages, and visualise reading statistics with interactive charts.",
    techStack: [
      "React + JavaScript",
      "React Router Routing",
      "DaisyUI + Tailwind CSS",
      "Recharts Statistics",
      "Read List + Wishlist State",
      "Netlify Deployment",
    ],
    features: [
      "Explore book listings with detailed book information",
      "Read list management for finished books",
      "Wishlist management for books to read later",
      "Sort books by rating, pages and other criteria",
      "Interactive reading statistics with charts",
      "Responsive UI for tracking reading anywhere",
    ],
    challenges:
      "Managing read-list and wishlist state without duplicates, sorting logic by rating and pages, and clear chart visualisation of reading statistics.",
    improvements:
      "User accounts with cloud sync, reading goals, book search API, reviews and yearly reading reports.",
    liveUrl: "https://book-vibe-nihalxofficial.netlify.app",
    sourceUrl: "https://github.com/nihalxofficial/Book-Vibe",
    downloadUrl: "",
    thumbnailUrl: showcase("BookVibe"),
    order: 9,
  },
  {
    title: "HomeCrew",
    slug: "homecrew-home-services-platform",
    category: "Marketplace",
    categories: ["Marketplace", "AI", "Platform"],
    shortDescription:
      "AI-powered home services marketplace where customers book verified pros and professionals generate listings with AI.",
    description:
      "A home services booking platform connecting customers with verified professionals for cleaning, repairs and more, with AI help to diagnose problems and generate service listings.",
    techStack: [
      "Next.js + TypeScript",
      "Express.js + Node.js + MongoDB",
      "Better Auth + JWT",
      "Google Gemini AI",
      "Groq AI",
      "Tailwind CSS + HeroUI",
    ],
    features: [
      "Customer discovery: category browsing with live counts, search and compare pros by price, rating and availability",
      "Booking verified, background-checked pros for cleaning, repairs, painting, tutoring and installation",
      "Gemini AI advisor: multi-turn chat that diagnoses the problem and matches it to real categories",
      "Groq AI tools: turns a one-line idea into a complete structured service listing for professionals",
      "For Pros onboarding and listing flow, plus reviews, testimonials, blog, FAQ hub and newsletter",
      "Layered Express API (Route-Controller-Service-Repository-Model) with auth; AI keys never reach the browser",
    ],
    challenges:
      "Running two AI providers server-side behind a typed, layered Express API, keeping AI-generated listings and category matching consistent with real data, and never exposing provider keys to the browser.",
    improvements:
      "Real-time booking availability, in-app payments, professional dashboards, customer-pro messaging, location search and admin analytics.",
    liveUrl: "https://homecrew-rosy.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/HomeCrew-Home-Services-Platform",
    downloadUrl: "",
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
    category: "Platform",
    categories: ["Platform", "Dashboard", "Marketplace"],
    shortDescription:
      "Full-stack game discovery and download platform with better-auth Google login, cross-service JWT verification, an admin upload dashboard and Cloudinary-backed file delivery.",
    description:
      "A full-stack game discovery and download platform with Google login, an admin upload dashboard and cloud file delivery, built as separate Next.js and Express services.",
    techStack: [
      "Next.js 16 + React 19 + TypeScript",
      "Express.js + Node.js + MongoDB Atlas",
      "Better Auth + Google OAuth",
      "JWT / JWKS Verification",
      "Cloudinary + Multer Uploads",
      "Tailwind CSS + Framer Motion",
    ],
    features: [
      "Game discovery: backend search, genre/platform filters, animated catalogue with carousels and marquee UI",
      "Auth: email/password and one-click Google login via Better Auth, tokens kept out of the browser",
      "Cross-service security: JWT issued by the client, verified zero-trust against a live JWKS endpoint",
      "Admin dashboard: upload game metadata, thumbnails, gallery images and installer files",
      "Cloudinary file delivery with in-memory uploads, popup-safe download flow and per-user history",
      "Atomic download counters, review system and layered Model-Repository-Service-Controller backend",
    ],
    challenges:
      "Cross-service authentication between separately deployed frontend and API, serverless-safe file uploads without local disk, and a reliable download flow against popup blockers.",
    improvements:
      "Wishlist and favourites, signed short-lived download links, game comments, user profiles, stricter role checks and rate limiting.",
    liveUrl: "https://stash-pied-chi.vercel.app",
    sourceUrl: "https://github.com/nihalxofficial/Stash-Online-Gaming-Site",
    downloadUrl: "",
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
    CategoryModel.deleteMany({}),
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
  await CategoryModel.insertMany(DEFAULT_CATEGORIES);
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
    categories: await CategoryModel.countDocuments(),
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
