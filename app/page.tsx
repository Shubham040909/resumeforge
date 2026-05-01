import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import {
  FileText, Sparkles, Download, Zap, Shield, Star,
  CheckCircle, ArrowRight, Users, Trophy
} from "lucide-react";

const TEMPLATES = [
  { name: "Modern", color: "from-indigo-500 to-purple-600", desc: "Clean, contemporary design" },
  { name: "Classic", color: "from-gray-700 to-gray-900", desc: "Timeless professional style" },
  { name: "Minimal", color: "from-slate-400 to-slate-600", desc: "Simple and elegant" },
  { name: "Creative", color: "from-amber-500 to-orange-600", desc: "Stand out from the crowd" },
  { name: "Executive", color: "from-yellow-600 to-amber-700", desc: "Senior leadership focused" },
];

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Powered Writing",
    desc: "Let Claude AI generate your professional summary and suggest skills based on your experience.",
  },
  {
    icon: Zap,
    title: "Real-Time Preview",
    desc: "See your resume update live as you type — no waiting, no surprises.",
  },
  {
    icon: Download,
    title: "Instant PDF Export",
    desc: "Download a pixel-perfect PDF ready to send to any employer.",
  },
  {
    icon: Shield,
    title: "Your Data is Safe",
    desc: "Resumes are saved to your account and only visible to you.",
  },
  {
    icon: FileText,
    title: "Cover Letter Builder",
    desc: "Generate a tailored cover letter for each job application in seconds.",
  },
  {
    icon: Trophy,
    title: "5 Pro Templates",
    desc: "Switch between Modern, Classic, Minimal, Creative, and Executive styles.",
  },
];

const STATS = [
  { value: "50,000+", label: "Resumes Created" },
  { value: "4.9/5", label: "User Rating" },
  { value: "3 min", label: "Avg. Build Time" },
  { value: "Free", label: "To Get Started" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-15" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm mb-6">
              <Sparkles size={14} className="text-amber-400" />
              <span>Powered by Claude AI</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1]">
              Build a resume that
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400"> gets you hired</span>
            </h1>

            <p className="mt-6 text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Create a stunning, professional resume in minutes. AI writes your summary, suggests skills, and our live preview keeps you in control.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/builder/new">
                <Button size="lg" className="gap-2 bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/30 text-base px-8 py-3">
                  Build my resume — it's free
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="#templates">
                <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10 text-base px-8 py-3">
                  View templates
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-slate-400">
              {["No credit card required", "Free PDF download", "Save unlimited resumes"].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-green-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Hero mockup */}
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="grid grid-cols-5 gap-3 h-64">
                <div className="col-span-2 bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                  <div className="h-2 bg-white/30 rounded w-3/4" />
                  <div className="h-2 bg-white/20 rounded w-full" />
                  <div className="h-2 bg-white/20 rounded w-5/6" />
                  <div className="h-2 bg-indigo-400/50 rounded w-1/2 mt-4" />
                  <div className="h-2 bg-white/20 rounded w-full" />
                  <div className="h-2 bg-white/20 rounded w-4/5" />
                </div>
                <div className="col-span-3 bg-white rounded-xl overflow-hidden shadow-xl">
                  <div className="h-12 bg-indigo-600 px-4 py-3 flex items-end">
                    <div className="h-2 bg-white/80 rounded w-1/3" />
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="h-2 bg-gray-200 rounded w-3/4" />
                    <div className="h-2 bg-gray-100 rounded w-full" />
                    <div className="h-2 bg-gray-100 rounded w-5/6" />
                    <div className="h-px bg-gray-100 my-3" />
                    <div className="h-2 bg-indigo-200 rounded w-1/4" />
                    <div className="h-2 bg-gray-100 rounded w-full" />
                    <div className="h-2 bg-gray-100 rounded w-4/5" />
                    <div className="h-2 bg-gray-100 rounded w-3/4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-100 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-indigo-600">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              5 professionally designed templates
            </h2>
            <p className="mt-3 text-lg text-gray-500">
              Each template is crafted to impress — switch between them instantly.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TEMPLATES.map((t) => (
              <Link key={t.name} href="/builder/new" className="group">
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                  <div className={`h-40 bg-gradient-to-br ${t.color} p-4`}>
                    <div className="bg-white/10 rounded p-2 h-full space-y-1.5">
                      <div className="h-1.5 bg-white/60 rounded w-3/4" />
                      <div className="h-1 bg-white/40 rounded w-full" />
                      <div className="h-1 bg-white/40 rounded w-5/6" />
                      <div className="h-px bg-white/30 my-1" />
                      <div className="h-1 bg-white/30 rounded w-1/2" />
                      <div className="h-1 bg-white/25 rounded w-full" />
                      <div className="h-1 bg-white/25 rounded w-4/5" />
                    </div>
                  </div>
                  <div className="p-3 bg-white">
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Everything you need to land your dream job
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center mb-4">
                  <f.icon size={20} className="text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-600 to-purple-700 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold">Ready to build your resume?</h2>
          <p className="mt-4 text-lg text-indigo-200">
            Join thousands of job seekers who land interviews faster with ResumeForge.
          </p>
          <Link href="/builder/new" className="inline-block mt-8">
            <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 shadow-lg gap-2 text-base px-8 py-3">
              Start building for free
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-100 text-center text-sm text-gray-500">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="bg-indigo-600 rounded p-1">
            <FileText size={14} className="text-white" />
          </div>
          <span className="font-semibold text-gray-700">ResumeForge</span>
        </div>
        <p>© 2025 ResumeForge. Build your future.</p>
      </footer>
    </div>
  );
}
