"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import { ImportResumeButton } from "@/components/dashboard/ImportResumeButton";
import { Plus, FileText, Trash2, Edit, Clock, ArrowRight, FileEdit } from "lucide-react";

interface Resume {
  id: string;
  title: string;
  template: string;
  updatedAt: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/resumes")
        .then((r) => r.json())
        .then((data) => { setResumes(Array.isArray(data) ? data : []); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [status]);

  const deleteResume = async (id: string) => {
    if (!confirm("Delete this resume?")) return;
    await fetch(`/api/resumes/${id}`, { method: "DELETE" });
    setResumes((prev) => prev.filter((r) => r.id !== id));
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {session?.user?.name?.split(" ")[0] || "there"}!
            </h1>
            <p className="mt-1 text-sm text-gray-500">Manage your resumes and cover letters</p>
          </div>
          <Link href="/builder/new">
            <Button className="gap-2">
              <Plus size={16} />
              New resume
            </Button>
          </Link>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { href: "/builder/new", icon: FileText, label: "New Resume", desc: "Start from scratch", color: "indigo" },
            { href: "/cover-letter", icon: FileEdit, label: "Cover Letter", desc: "Write a cover letter", color: "purple" },
          ].map((action) => (
            <Link key={action.label} href={action.href}>
              <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group">
                <div className={`w-10 h-10 rounded-xl bg-${action.color}-100 flex items-center justify-center mb-3`}>
                  <action.icon size={20} className={`text-${action.color}-600`} />
                </div>
                <p className="font-semibold text-gray-900 text-sm">{action.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{action.desc}</p>
              </div>
            </Link>
          ))}
          <ImportResumeButton />
        </div>

        {/* Resumes */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Your Resumes ({resumes.length})
          </h2>

          {resumes.length === 0 ? (
            <div className="text-center py-16 border-2 border-dashed border-gray-200 rounded-2xl bg-white">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
                <FileText size={24} className="text-indigo-400" />
              </div>
              <h3 className="font-semibold text-gray-900">No resumes yet</h3>
              <p className="text-sm text-gray-500 mt-1 mb-6">Create your first resume and get hired faster</p>
              <Link href="/builder/new">
                <Button className="gap-2">
                  <Plus size={16} />
                  Build your first resume
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {resumes.map((resume) => (
                <div key={resume.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group">
                  <div className="h-36 bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
                    <div className="w-20 h-28 bg-white rounded shadow-sm border border-gray-100 p-2 space-y-1.5">
                      <div className="h-1.5 bg-indigo-200 rounded w-4/5" />
                      <div className="h-1 bg-gray-100 rounded w-full" />
                      <div className="h-1 bg-gray-100 rounded w-3/4" />
                      <div className="h-px bg-gray-100 my-0.5" />
                      <div className="h-1 bg-gray-100 rounded w-full" />
                      <div className="h-1 bg-gray-100 rounded w-5/6" />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-sm text-gray-900 truncate">{resume.title}</p>
                    <p className="text-xs text-gray-400 capitalize mt-0.5">{resume.template} template</p>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                      <Clock size={11} />
                      {new Date(resume.updatedAt).toLocaleDateString()}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Link href={`/builder/${resume.id}`} className="flex-1">
                        <Button size="sm" className="w-full gap-1.5 text-xs">
                          <Edit size={12} />
                          Edit
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-400 hover:text-red-600 hover:bg-red-50 px-2"
                        onClick={() => deleteResume(resume.id)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
