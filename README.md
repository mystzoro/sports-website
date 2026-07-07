# 👟 SHOE WORLD STUDIO — Premium Interactive Footwear Platform

[![Next.js Version](https://img.shields.io/badge/Next.js-v16.2.10-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React Version](https://img.shields.io/badge/React-v19.2.4-blue?logo=react&logoColor=white)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38BDF8?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-v12.4.2-FF69B4?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![GSAP](https://img.shields.io/badge/GSAP-v3.15.0-green?logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![Lenis Scroll](https://img.shields.io/badge/Lenis_Scroll-v1.3.25-orange)](https://github.com/darkroomengineering/lenis)

> **Shoe World Studio** is an ultra-premium, cinematic web application that redefines the digital footwear experience. Combining advanced scroll-driven scroll-animations, custom pre-rendered 3D-like disassembly sequences, and a seamless shopping cart environment, it provides users with an immersive space to discover and customize performance athletic shoes.

---

## 📸 Screenshots Showcase

Here is a visual walk-through of the premium interfaces inside Shoe World Studio:

| **Cinematic Hero Landing** | **Interactive 3D-Scroll Configurator** |
|:---:|:---:|
| ![Home Page](./public/screenshots/home.png) | ![Collections Page](./public/screenshots/collections.png) |

| **Technology & Innovation** | **About / Brand Heritage** |
|:---:|:---:|
| ![Technology Page](./public/screenshots/technology.png) | ![About Page](./public/screenshots/about.png) |

| **Premium Contact Form** | **Shopping Cart Drawer** |
|:---:|:---:|
| ![Contact Page](./public/screenshots/contact.png) | ![Shopping Cart](./public/screenshots/contact.png) |

---

## ⚡ Key Features

*   **Cinematic Video Hero Section:** Auto-playing, speed-controlled background video overlays matching a sleek radial gradient cursor spotlight and parallax title text.
*   **Scroll-Driven Customizer (ShoeWorldLanding):** Interactive, frame-by-frame 3D disassembling shoe sequence driven by user scroll or mouse drags. Built with pre-rendered frame loading and HTML5 Canvas drawing.
*   **Fully Functional Cart Context:** A global state-managed shopping cart using React Context. Features slide-out drawer animations, real-time quantity modifiers, item deletions, and automated pricing calculations.
*   **Tech Innovations Hub:** Interactive GSAP-animated showreel highlighting performance shoe components (Carbon Fibre Plate, Nitrogen-infused foam, Engineered Knit).
*   **Premium Interactive Form:** Contact page with micro-animated input fields, label lifting, validation, and simulated server dispatch with visual completion animations.
*   **Ultra-Smooth Lenis Scroll:** Implementation of Lenis smooth scrolling for premium desktop feel, fully synchronized with Framer Motion and GSAP scroll triggers.

---

## 🛠️ Technology Stack

*   **Framework:** [Next.js 16 (App Router)](https://nextjs.org/) using Turbopack compiler.
*   **Core Logic:** [React 19](https://react.dev/) (Hooks, Client Components, Context API).
*   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with PostCSS configuration, supporting modern container queries, CSS variables, and clean class structure.
*   **Animations:**
    *   [GSAP (GreenSock)](https://greensock.com/gsap/) for advanced timelines and performance-oriented layout transitions.
    *   [Framer Motion](https://www.framer.com/motion/) for declarative React animations, entry transitions, and layout morphing.
*   **Scroll Physics:** [Lenis](https://github.com/darkroomengineering/lenis) for universal smooth scroll.
*   **Icons:** [Lucide React](https://lucide.dev/) for crisp, scalable vectors.

---

## 📂 Project Directory Structure

```text
sports/
├── public/                 # Static assets
│   ├── shoes/              # Shoe product images (Stealth Fly, Volt Speed, etc.)
│   ├── shoedump/           # Image frames for the 3D-like disassembly scroll animation
│   ├── screenshots/        # Application screenshots for GitHub
│   └── hero-video.mp4      # Cinematic hero video ad
├── src/
│   └── app/                # Next.js App Router root
│       ├── about/          # Brand heritage page
│       ├── collections/    # Catalog & Interactive customizer page
│       ├── contact/        # Premium validation contact page
│       ├── technology/     # Performance innovation showreel page
│       ├── components/     # Reusable UI components
│       │   ├── HomePage.tsx            # Cinematic main page layout
│       │   ├── Navbar.tsx              # Animated glass navbar with cart drawer
│       │   ├── CollectionsContent.tsx  # Product catalog and cart trigger
│       │   ├── ShoeWorldLanding.tsx    # 3D Canvas scroll-disassemble customizer
│       │   └── SmoothScroll.tsx        # Lenis smooth-scroll wrapper
│       ├── context/        # Shopping Cart global state context
│       ├── globals.css     # Global stylesheets and Tailwind layers
│       └── layout.tsx      # Core metadata & layout wrapper
├── package.json            # Node dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

---

## 🚀 Getting Started

Follow these steps to run the application locally:

### 1. Prerequisites

Ensure you have **Node.js 18+** and **npm** (or yarn/pnpm) installed.

### 2. Clone the Repository

```bash
git clone https://github.com/mystzoro/sports-website.git
cd sports-website
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application in action.

### 5. Build for Production

To compile a highly optimized production build:

```bash
npm run build
npm start
```

---

## ⚙️ Custom 3D Frame Sequence Preloader

The scroll-disassembly customizer loads a sequence of frames from `/public/shoedump` and draws them onto an HTML5 Canvas based on the scroll position of the viewport. This provides a lightweight, performant, and reliable alternative to running heavy 3D GLTF models on low-end devices while preserving cinematic shadows and material reflections.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mystzoro/sports-website/issues).

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
