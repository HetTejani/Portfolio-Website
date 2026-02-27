# Email Integration & Setup Guide

## 📧 Email Integration (EmailJS)

Your portfolio now has **real-time email form submission notifications** configured to send emails to `tejanihet05@gmail.com`.

### Quick Setup (5 minutes)

#### Step 1: Install Dependencies
```bash
npm install
```

#### Step 2: Create EmailJS Account
1. Go to [emailjs.com](https://www.emailjs.com/)
2. Click "Sign Up Free" and create your account
3. Verify your email

#### Step 3: Get Your Public Key
1. In your EmailJS dashboard, go to **Account → API Keys**
2. Copy your **Public Key** (starts with "4" or similar)

#### Step 4: Set Up Email Service
1. Go to **Email Services** in your dashboard
2. Click **"Add Service"**
3. Choose your email provider (Gmail, Outlook, etc.):
   - **Gmail**: Select "Gmail", authorize your account, click "Create Service"
   - **Other**: You can also use a custom SMTP server
4. Copy your **Service ID** (e.g., `service_abc123`)

#### Step 5: Create Email Template
1. Go to **Email Templates**
2. Click **"Create New Template"**
3. Name it (e.g., `contact_form`)
4. Use this template content:

```
Subject: Contact Form Submission: {{subject}}

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
This email was sent from your portfolio website
```

5. Copy your **Template ID** (e.g., `template_xyz789`)

#### Step 6: Configure Environment Variables
1. Rename `.env.example` to `.env.local` (or create it)
2. Add your credentials:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=service_xxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxx
```

3. Save the file

#### Step 7: Test
1. Run `npm run dev`
2. Open the portfolio locally
3. Fill out the contact form and submit
4. Check your email (`tejanihet05@gmail.com`) for the test message

### ✅ Deployment (Vercel)

When deploying to Vercel:

1. Go to your Vercel project settings
2. Navigate to **Environment Variables**
3. Add the three EmailJS variables:
   - `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
4. Deploy your project

**Note**: The `.env.local` file is in `.gitignore`, so it won't be committed to GitHub. Make sure to set environment variables in Vercel's dashboard.

---

## 📝 New Projects Added

Two new projects have been added to your portfolio:

### 1. Service & Complaint Management System (SCMS)
- **Type**: Full-Stack Web Application
- **Tech Stack**: React.js, Tailwind CSS, Node.js, Express.js, MySQL
- **Features**: Role-based auth, complaint tracking, real-time updates
- **GitHub**: 
  - Frontend: https://github.com/HetTejani/SCMS-frontend
  - Backend: https://github.com/HetTejani/SCMS-backend
- **Thumbnail**: Uses `SCMS_thumbnail.png`

### 2. Portfolio Website
- **Type**: Personal Developer Portfolio
- **Tech Stack**: TypeScript, React, Tailwind CSS, Vite
- **Features**: Project gallery, skills showcase, contact form, social integration
- **Live Demo**: https://het-tejani-portfolio.vercel.app/
- **GitHub**: https://github.com/HetTejani/Portfolio-Website
- **Thumbnail**: Uses `Portfolio_thumbnail.png`

Both projects are automatically displayed in the Projects section and are searchable.

---

## 🔐 Security Notes

⚠️ **Important**: Never commit your `.env.local` file to GitHub. It's already listed in `.gitignore`.

Your EmailJS Public Key is safe to expose in frontend code (it's meant to be public). However:
- Keep your Private Key secure (never put in code)
- Monitor your EmailJS usage for suspicious activity
- Consider rate-limiting on the backend if deploying with Vercel Functions

---

## 📞 Troubleshooting

### Form not sending emails?
1. Check `.env.local` is created and has correct values
2. Verify EmailJS credentials in your dashboard
3. Open browser console for error messages
4. Check if your email service is authorized in EmailJS

### "Configuration Error" message?
- Your environment variables aren't loaded
- Restart `npm run dev` after creating `.env.local`
- Make sure variable names match exactly (case-sensitive)

### Emails going to spam?
- Add your sender email to Gmail contacts
- Check unsubscribe link on emails (EmailJS handles this)
- Verify domain authentication in your email provider

---

## 🚀 Next Steps

1. ✅ Set up EmailJS
2. ✅ Deploy to Vercel with environment variables
3. Optional: Set up backend for database storage and broader rate-limiting
4. Optional: Add email templates for different submission types

Happy emailing! 🎉
