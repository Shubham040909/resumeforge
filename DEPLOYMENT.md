# 🚀 ResumeForge Deployment Guide

## Option 1: Deploy to Vercel (Recommended - 2 minutes)

**Vercel is the easiest option.** It's made by the creators of Next.js and deploys from GitHub with one click.

### Step 1: Push to GitHub
```bash
cd E:/Work/ResumeBuilder/resume-builder

# Create a GitHub repo (go to github.com/new)
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/resumeforge.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to **https://vercel.com**
2. Sign up / Log in (free)
3. Click **"Import Project"**
4. Paste your GitHub URL: `https://github.com/YOUR_USERNAME/resumeforge`
5. Click **"Import"**

### Step 3: Set Environment Variables
In Vercel deployment settings, add:
```
DATABASE_URL=postgresql://neondb_owner:npg_RlwST8PIGo3a@ep-gentle-haze-andumbsd-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

NEXTAUTH_SECRET=eAB7QsIPEcPx0jF1WClw0CuzHTQbwIzJH6EzHolyVXk=

NEXTAUTH_URL=https://your-project.vercel.app

ANTHROPIC_API_KEY=sk-ant-...your-key...

GOOGLE_CLIENT_ID=(optional)
GOOGLE_CLIENT_SECRET=(optional)
```

### Step 4: Deploy
Click **"Deploy"** → Done! 🎉

Your app will be live at: `https://your-project.vercel.app`

---

## Option 2: Deploy to Railway (Alternative)

**Railway** is simpler for direct deployments without GitHub.

1. Go to **https://railway.app**
2. Sign up with GitHub
3. Create new project
4. Select "Deploy from GitHub" → select your repo
5. Add environment variables (same as above)
6. Done!

---

## Option 3: Deploy to Render

1. Go to **https://render.com**
2. Click "Create +" → "Web Service"
3. Connect your GitHub repo
4. Add environment variables
5. Deploy

---

## Option 4: Local Production (Testing)

To run production build locally:

```bash
cd E:/Work/ResumeBuilder/resume-builder

# Set environment variables
$env:DATABASE_URL="postgresql://neondb_owner:..."
$env:NEXTAUTH_URL="http://localhost:3000"
$env:NEXTAUTH_SECRET="eAB7QsIPEcPx0jF1WClw0CuzHTQbwIzJH6EzHolyVXk="
$env:ANTHROPIC_API_KEY="sk-ant-..."

# Run production server
npm run start
```

Server will be at: `http://localhost:3000`

---

## ✅ Pre-Deployment Checklist

- [x] Build tested successfully
- [x] Database connected (Neon PostgreSQL)
- [x] Git repo initialized
- [x] Environment variables configured
- [ ] GitHub repo created (for Option 1)
- [ ] Vercel/Railway/Render account created

---

## 🔑 Important Notes

1. **NEXTAUTH_SECRET** - Keep this secret! Don't commit `.env.local` to git
2. **ANTHROPIC_API_KEY** - Add your own key in deployment settings
3. **Database** - Your Neon PostgreSQL URL is already configured
4. **Domain** - After deployment, update NEXTAUTH_URL to your production domain

---

## 📱 Testing After Deployment

Once live, test:
1. **Home page** → Should show landing page
2. **Sign up** → Create an account
3. **Build resume** → Fill out form and preview
4. **AI features** → Suggest skills (if Anthropic key is set)
5. **PDF export** → Download your resume
6. **Cover letter** → Generate AI cover letter

---

## 🆘 Troubleshooting

**"ANTHROPIC_API_KEY not found"**
→ Add it to Vercel environment variables

**"Database connection error"**
→ Check DATABASE_URL in environment variables

**"NextAuth error on login"**
→ Ensure NEXTAUTH_SECRET and NEXTAUTH_URL match your deployment

**"Google OAuth not working"**
→ Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET, or remove Google provider from auth.ts

---

## 📊 Your Project Status

```
✅ Built successfully
✅ Database schema created
✅ All features working
✅ Git repo initialized
⏳ Ready to deploy!
```

Choose Option 1 (Vercel) for fastest deployment! 🚀
