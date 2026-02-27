# EmailJS Setup - Quick Guide

## ⚠️ Current Issue
You're getting a **400 error** because your EmailJS credentials aren't configured yet.

## ✅ Quick Fix (5 minutes)

### Step 1: Create Free EmailJS Account
1. Go to **https://www.emailjs.com/**
2. Click **"Sign Up Free"**
3. Create account and verify email

### Step 2: Get Your Public Key
1. Log in to EmailJS dashboard
2. Click **Account** → **API Keys**
3. Copy the **Public Key** (it's a long string)
4. Paste it into `.env.local`:
   ```
   VITE_EMAILJS_PUBLIC_KEY=your_copied_public_key
   ```

### Step 3: Add Email Service
1. In dashboard, click **Email Services** (left menu)
2. Click **Add New Service**
3. Choose your email provider:
   - ✅ **Gmail** (easiest): Select "Gmail", authorize your account
   - Other options available too
4. Click **Create Service**
5. Copy your **Service ID** (e.g., `service_abc123xyz`)
6. Paste it into `.env.local`:
   ```
   VITE_EMAILJS_SERVICE_ID=service_abc123xyz
   ```

### Step 4: Create Email Template
1. In dashboard, click **Email Templates** (left menu)
2. Click **Create New Template**
3. Name: `contact_portfolio` (or anything you want)
4. In the email template editor, set up these fields:

**Subject:**
```
Contact Form: {{subject}}
```

**Body:**
```
From: {{from_name}} ({{from_email}})

Message:
{{message}}
```

5. Copy your **Template ID** (e.g., `template_xyz789abc`)
6. Paste it into `.env.local`:
   ```
   VITE_EMAILJS_TEMPLATE_ID=template_xyz789abc
   ```

### Step 5: Your .env.local should look like:
```
VITE_EMAILJS_PUBLIC_KEY=abc123def456ghi789jkl
VITE_EMAILJS_SERVICE_ID=service_abc123xyz
VITE_EMAILJS_TEMPLATE_ID=template_xyz789abc
```

### Step 6: Restart Dev Server
```bash
npm run dev
```

## ✅ Test It
1. Open your portfolio at `http://localhost:8081`
2. Scroll to **Contact** section
3. Fill out the form and submit
4. Check that email receives the message

## 🔐 Important Notes
- Your `.env.local` is in `.gitignore` (won't be committed)
- Public Key is safe to expose (meant for frontend)
- Never share your Private Key
- EmailJS Free plan allows 200 emails/month

## ❓ Still Getting 400 Error?
Check these:
1. ✓ All 3 values are set in `.env.local` (no empty values)
2. ✓ Service ID and Template ID match what's in EmailJS dashboard
3. ✓ Restart your dev server after adding credentials
4. ✓ Template parameters match: `from_name`, `from_email`, `subject`, `message`

## 📞 Need Help?
- EmailJS docs: https://www.emailjs.com/docs/
- Check browser console for detailed error messages
- Contact me at tejanihet05@gmail.com for support
