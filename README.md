# 🎯 ResumeForge

**A full-stack AI-powered resume builder** built with Next.js, Claude AI, and Tailwind CSS.

Build stunning, ATS-friendly resumes in minutes with AI-powered suggestions, live preview, 5 professional templates, and instant PDF export.

## ✨ Features

- 🎨 **5 Professional Templates** - Modern, Classic, Minimal, Creative, Executive (switch instantly)
- ✍️ **AI-Powered Writing** - Claude AI generates summaries and suggests skills
- 👁️ **Live Preview** - See your resume update in real-time as you type
- 📄 **PDF Export** - Download your resume as a professionally formatted PDF
- 🔐 **User Accounts** - Sign up with email or Google OAuth, save unlimited resumes
- 📝 **Cover Letter Builder** - Generate tailored cover letters with AI
- 💾 **Cloud Database** - All resumes saved securely to PostgreSQL
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database (or free Neon account)

### Local Development

```bash
cd resume-builder

# Install dependencies (already done)
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values:
# - DATABASE_URL (PostgreSQL connection string)
# - NEXTAUTH_SECRET (generate one: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
# - ANTHROPIC_API_KEY (from https://console.anthropic.com)

# Push database schema
npm run db:push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, NextAuth v5
- **Database**: PostgreSQL with Prisma ORM
- **AI**: Claude AI (Anthropic SDK)
- **Export**: jsPDF + html2canvas
- **State**: Zustand
- **Validation**: Zod
- **Icons**: Lucide React

## 🏗️ Project Structure

```
resume-builder/
├── app/
│   ├── (auth)/              # Login/Signup pages
│   ├── (dashboard)/         # Dashboard
│   ├── builder/[id]/        # Resume builder (main feature)
│   ├── cover-letter/        # Cover letter builder
│   ├── api/                 # API routes
│   └── page.tsx             # Landing page
├── components/
│   ├── builder/             # Form steps, templates, preview
│   ├── landing/             # Landing page components
│   └── ui/                  # Reusable UI components
├── lib/
│   ├── auth.ts              # NextAuth configuration
│   ├── anthropic.ts         # Claude AI functions
│   ├── prisma.ts            # Database client
│   ├── store.ts             # Zustand state management
│   └── utils.ts             # Utility functions
├── prisma/
│   └── schema.prisma        # Database schema
└── types/
    ├── resume.ts            # Resume data types
    └── next-auth.d.ts       # NextAuth type augmentation
```

## 🎯 Usage

### 1. Create Account
- Sign up at `/signup` with email or Google
- Or log in at `/login`

### 2. Build Resume
- Go to dashboard and click "New Resume"
- Fill out 5 steps:
  1. **Personal Info** - Name, email, links
  2. **Work Experience** - Jobs with descriptions
  3. **Education** - Degrees and institutions
  4. **Skills** - Add manually or let AI suggest
  5. **Summary** - Write or generate with AI
- Switch templates anytime
- Auto-saves your progress

### 3. Export & Share
- Download as PDF
- Share link (coming soon)
- Print directly

### 4. Cover Letter
- Go to `/cover-letter`
- Fill in job details
- Generate AI-powered cover letter

## 🚀 Deployment

### Deploy to Vercel (Recommended)
See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

**Quick version:**
1. Push to GitHub
2. Import on Vercel.com
3. Add environment variables
4. Click "Deploy" ✨

### Deploy to Railway/Render
Also documented in [DEPLOYMENT.md](DEPLOYMENT.md)

## 🔑 Environment Variables

Create `.env.local` in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/resumebuilder"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Anthropic AI
ANTHROPIC_API_KEY="sk-ant-..."

# Google OAuth (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

## 📖 API Routes

- `POST /api/auth/register` - Create new account
- `GET/POST /api/resumes` - List/create resumes
- `GET/PUT/DELETE /api/resumes/[id]` - Resume CRUD
- `POST /api/ai/summary` - Generate professional summary
- `POST /api/ai/skills` - Suggest relevant skills
- `POST /api/ai/cover-letter` - Generate cover letter
- `GET/POST /api/cover-letters` - Cover letter management

## 🧪 Testing

```bash
# Type check
npx tsc --noEmit

# Build for production
npm run build

# Run production build locally
npm run start

# Open Prisma Studio (view database)
npm run db:studio
```

## 🤝 Contributing

Feel free to fork and contribute! Here are some ideas:

- [ ] Resume templates marketplace
- [ ] LinkedIn data import
- [ ] Interview prep mode
- [ ] Salary calculator
- [ ] Job board integration
- [ ] Email notifications
- [ ] Social sharing
- [ ] Analytics dashboard

## 📄 License

MIT License - feel free to use this project for personal or commercial use.

## 🆘 Troubleshooting

**"Environment variable not found"**
→ Check `.env.local` file exists and has all required variables

**"Database connection error"**
→ Verify DATABASE_URL is correct and database is running

**"AI features not working"**
→ Add your ANTHROPIC_API_KEY and restart dev server

**"Build fails"**
→ Run `npm install` and `npm run db:push`

## 📞 Support

- **Issues**: Open a GitHub issue
- **Questions**: Check DEPLOYMENT.md
- **Local help**: Read comments in code files

## 🎉 Ready to Deploy?

1. Read [DEPLOYMENT.md](DEPLOYMENT.md)
2. Push to GitHub
3. Deploy to Vercel in 2 clicks
4. Share your live resume builder!

---

**Made with ❤️ using Next.js and Claude AI**

Happy building! 🚀
