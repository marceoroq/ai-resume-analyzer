import { Link } from "react-router";
import { usePuterStore } from "~/lib/puter";

export const Navbar = () => {
  const { auth } = usePuterStore();

  return (
    <nav className="navbar">
      <Link to="/">
        <p className="text-xl font-bold text-gradient">AI RESUME ANALYZER</p>
      </Link>
      <Link to="/upload">
        <p className="primary-button sm:w-fit">Upload Resume</p>
      </Link>
      <p
        className="bg-red-400 text-white px-4 py-2 rounded-full w-fit cursor-pointer"
        onClick={() => auth.signOut()}
      >
        Log Out
      </p>
    </nav>
  );
};
