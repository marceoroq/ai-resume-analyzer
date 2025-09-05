import type { Route } from "./+types/home";
import { useNavigate } from "react-router";

import { usePuterStore } from "~/lib/puter";

import { Navbar } from "~/components/navbar";
import { ResumeCard } from "~/components/resume-card";
import { resumes } from "@/constants";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Resume Analyzer" },
    {
      name: "description",
      content:
        "Analyze your resume with artificial intelligence and optimize it for ATS systems. Get detailed feedback and improve your job opportunities.",
    },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();
  const navigate = useNavigate();

  if (!auth.isAuthenticated) {
    return navigate("/auth?next=/");
  }

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover bg-center">
      <Navbar />
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Track your Applications & Resume Ratings</h1>
          <h2>Review your submissions and check AI-powered feedback</h2>
        </div>

        {resumes.length > 0 && (
          <div className="resumes-section">
            {resumes.map((resume: Resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
