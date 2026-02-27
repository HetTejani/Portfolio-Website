# HET N TEJANI - Software Developer Portfolio

A professional, modern, and minimal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Dark/Light Mode**: Toggle between themes with localStorage persistence
- **Smooth Animations**: Subtle entrance animations using Framer Motion
- **Accessible**: Semantic HTML, ARIA attributes, and reduced-motion support
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Contact Form**: Client-side validation with toast notifications
- **Project Filtering**: Search and filter projects by technology
- **Print-Ready Resume**: Dedicated resume page with print-friendly CSS

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Sticky navigation with mobile menu
│   │   └── Footer.tsx      # Footer with social links
│   ├── sections/
│   │   ├── HeroSection.tsx      # Hero with CTAs
│   │   ├── AboutSection.tsx     # Bio and highlights
│   │   ├── SkillsSection.tsx    # Categorized skills
│   │   ├── ProjectsSection.tsx  # Filterable project cards
│   │   ├── ExperienceSection.tsx # Timeline layout
│   │   ├── EducationSection.tsx # Education timeline
│   │   ├── AchievementsSection.tsx # Certifications
│   │   └── ContactSection.tsx   # Contact form
│   └── ui/                 # Shadcn UI components
├── hooks/
│   ├── useTheme.ts        # Dark/light mode management
│   ├── useScrollSpy.ts    # Active section tracking
│   └── use-toast.ts       # Toast notifications
├── lib/
│   ├── constants.ts       # All portfolio content/data
│   └── utils.ts           # Utility functions
├── pages/
│   ├── Index.tsx          # Main portfolio page
│   ├── Resume.tsx         # Print-ready resume
│   └── NotFound.tsx       # 404 page
└── index.css              # Design system tokens
```

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Shadcn/ui
- **Routing**: React Router v6
- **State**: React Query

## 🏃‍♂️ Local Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization

### Updating Content

All portfolio content is centralized in `src/lib/constants.ts`:

- `PERSONAL_INFO` - Name, title, contact info
- `SOCIAL_LINKS` - LinkedIn, GitHub, Instagram URLs
- `ABOUT_BIO` - About section biography
- `SKILLS` - Categorized skill sets
- `PROJECTS` - Project cards data
- `EDUCATION` - Education timeline
- `EXPERIENCE` - Work experience
- `ACHIEVEMENTS` - Certifications and awards

### Theming

The design system is defined in two files:

1. **`src/index.css`** - CSS custom properties for colors, shadows, gradients
2. **`tailwind.config.ts`** - Tailwind configuration and animations

Color palette uses HSL values for easy customization:
- Primary: Deep Navy (#0f172a)
- Accent: Teal (#14b8a6)
- Supporting: Neutral grays

## 🔧 Email Integration (Contact Form)

The contact form now sends real emails using **EmailJS**, a client-side email service. Follow these steps to set it up:

### Setup Instructions

1. **Create an EmailJS Account**
   - Sign up at [emailjs.com](https://www.emailjs.com/)
   - Go to Account → API Keys and copy your Public Key

2. **Create an Email Service**
   - In EmailJS dashboard, go to Email Services
   - Click "Create New Service" (or select an existing email provider)
   - Get your Service ID

3. **Create an Email Template**
   - In Email Templates, click "Create New Template"
   - Use the following template content:
   ```
   Subject: {{subject}}
   From: {{from_email}} ({{from_name}})
   Message: {{message}}
   ```
   - Get your Template ID

4. **Configure Environment Variables**
   - Copy `.env.example` to `.env.local`
   - Fill in your credentials:
   ```env
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   VITE_EMAILJS_SERVICE_ID=service_xxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxx
   ```

5. **Update Template Variables (if needed)**
   - Edit `src/components/sections/ContactSection.tsx` 
   - The form sends these variables to EmailJS:
     - `to_email` - Recipient (tejanihet05@gmail.com)
     - `from_name` - Visitor name
     - `from_email` - Visitor email
     - `subject` - Subject line
     - `message` - Message body

### Alternative: Backend Integration

For more advanced features (database storage, rate limiting, backend validation), you can integrate with a backend service:

1. Set up a Vercel Function or similar serverless backend
2. Create an endpoint to handle form submissions
3. Use Resend or similar for email sending from backend
4. Update the form to POST to your backend endpoint

### Backend Environment Variables (if used)

```env
# Email Service (Resend)
RESEND_API_KEY=your_resend_api_key

# Database (Supabase)
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Focus indicators for keyboard navigation
- Respects `prefers-reduced-motion`
- Color contrast meets WCAG 2.1 AA

## 📦 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

### Manual Deployment

```bash
npm run build
# Upload `dist` folder to your hosting provider
```

## 📄 License

MIT License - Feel free to use this template for your own portfolio.

---

Built by Het N Tejani
