import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

export function meta() {
  return [
    { title: "AI Resume Analyzer | Auth" },
    {
      name: "description",
      content:
        "Authenticate and manage your account with AI Resume Analyzer. Get access to your resume analysis and improve your job opportunities.",
    },
  ];
}

export default function Auth() {
  const { isLoading, auth } = usePuterStore();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPage = location.search.split("next=")[1];

  if (auth.isAuthenticated) {
    return navigate(nextPage);
  }

  return (
    <main className="bg-[url('/images/bg-auth.svg')] bg-cover bg-center min-h-screen flex items-center justify-center">
      <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-white rounded-xl p-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <h1>Welcome</h1>
            <h2 className="capitalize">Log in to continue your job journey</h2>
          </div>

          <div>
            {isLoading ? (
              <button disabled={true} className="auth-button animate-pulse">
                Signing in...
              </button>
            ) : (
              <button className="auth-button" onClick={() => auth.signIn()}>
                Sign In
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
