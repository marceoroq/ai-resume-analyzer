import { Link } from "react-router";

export const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">
        <p className="text-xl font-bold text-gradient">AI RESUME ANALYZER</p>
      </Link>
      <Link to="/upload">
        <p className="primary-button sm:w-fit">Upload Resume</p>
      </Link>
    </nav>
  );
};
