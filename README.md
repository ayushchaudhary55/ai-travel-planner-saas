# ✈️ AI Travel Planner SaaS

AI-powered travel planning platform that generates personalized travel itineraries, hotel recommendations, and destination insights based on user preferences, travel style, group type, trip duration, and budget.

## 🚀 Overview

AI Travel Planner SaaS is a full-stack web application designed to simplify trip planning through AI-driven recommendations. Users can create customized travel plans, receive hotel suggestions, manage travel preferences, and generate structured itineraries through an intuitive dashboard.

The platform combines modern web technologies with AI-powered workflows to deliver a seamless travel planning experience.

---

## ✨ Features

### User Management

* Secure authentication and authorization using Clerk
* User dashboard with personalized travel planning experience
* Credit-based trip generation system

### AI Travel Planning

* AI-generated personalized itineraries
* Destination-specific recommendations
* Budget-aware travel planning
* Group-based travel suggestions
* Travel vibe customization
* Special requirements support

### Travel Preferences

* Destination selection
* Date-based trip planning
* Budget categorization
* Custom budget support
* Solo, Couple, Family, and Friends travel modes
* Adventure, Relaxation, Culture, Foodie, and Shopping preferences

### Itinerary Management

* Multi-day travel schedules
* Hotel recommendations
* Estimated travel costs
* Meal recommendations
* Local transit suggestions
* Booking links integration

### Database & Backend

* PostgreSQL database integration
* Prisma ORM for data management
* User credit tracking
* Trip history storage
* Secure API routes

---

## 🛠️ Tech Stack

### Frontend

* Next.js 15
* TypeScript
* React
* Tailwind CSS

### Backend

* Next.js API Routes
* Prisma ORM
* PostgreSQL (Neon)

### Authentication

* Clerk Authentication

### AI Integration

* Google Gemini AI

### Deployment

* Vercel (Planned)

---

## 📂 Project Structure

```bash
app/
├── api/
│   └── generate-trip/
├── dashboard/
├── sign-in/
├── sign-up/

components/
├── TravelForm.tsx
├── ItineraryDisplay.tsx
├── UpgradeCard.tsx

lib/
├── prisma.ts
├── types.ts

prisma/
└── schema.prisma
```

---

## 📸 Screenshots

### Home Page

(Add screenshot here)

### Dashboard

(Add screenshot here)

### Generated Itinerary

(Add screenshot here)

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/ayushchaudhary55/ai-travel-planner-saas.git
cd ai-travel-planner-saas
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_key

DATABASE_URL=your_database_url

GEMINI_API_KEY=your_api_key
```

### Database Setup

```bash
npx prisma generate
npx prisma db push
```

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🏗️ Architecture Highlights

* Full-stack architecture using Next.js
* Type-safe development with TypeScript
* Secure authentication and route protection
* Database persistence with Prisma and PostgreSQL
* AI-powered itinerary generation workflow
* Modular component structure for scalability

---

## 🚧 Current Development Status

Active Development

The project is fully functional and continues to evolve with additional features and integrations.

### Planned Enhancements

* Live Flight Search APIs
* Real-Time Hotel Pricing APIs
* Interactive Maps Integration
* PDF Itinerary Export
* Razorpay Payment Integration
* Stripe Subscription Plans
* Multi-Currency Support
* AI Budget Optimization
* Saved Trip Collections
* Travel Analytics Dashboard

---

## 📈 Learning Outcomes

This project helped strengthen practical experience in:

* Full-Stack Web Development
* Authentication & Authorization
* Database Design
* API Development
* ORM Integration
* AI Application Development
* TypeScript
* SaaS Product Architecture
* Modern React Ecosystem

---

## 👨‍💻 Author

Ayush Chaudhary

AWS Certified Solutions Architect – Associate

GitHub: https://github.com/ayushchaudhary55

LinkedIn: [www.linkedin.com/in/ayush-chaudhary0494](http://www.linkedin.com/in/ayush-chaudhary0494)

---

## ⭐ Future Vision

The long-term goal is to transform AI Travel Planner SaaS into a production-ready travel assistant that combines itinerary generation, booking recommendations, travel budgeting, and AI-powered decision support within a single platform.
