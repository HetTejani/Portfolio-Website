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

## 🔧 Backend Integration (Future)

For full backend functionality (contact form storage, email sending), connect to **Lovable Cloud**:

1. Click "Connect Lovable Cloud" in the Lovable editor
2. Create database tables for contact submissions
3. Create edge functions for:
   - Storing contact form messages
   - Sending email notifications via Resend
   - Rate limiting

### Environment Variables (when backend is added)

```env
# Email Service (Resend)
RESEND_API_KEY=your_resend_api_key

# Database (auto-configured with Lovable Cloud)
SUPABASE_URL=auto_configured
SUPABASE_ANON_KEY=auto_configured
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

Built with ❤️ by Het N Tejani
