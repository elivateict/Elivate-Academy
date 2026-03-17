

import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-[#070F24]/95 backdrop-blur border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-0 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
          {/* Logo */}
          <Link to="/" className="">
  <h1 className="text-white text-2xl">Logo image</h1>

 
</Link>


        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-5 md:gap-8 text-white text-sm md:text-base font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-cyan-300 transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-cyan-300 transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/hackathons"
                className="hover:text-cyan-300 transition-colors"
              >
                Hackthon
              </Link>
            </li>
            <li>
              <Link
                to="/curriculum"
                className="hover:text-cyan-300 transition-colors"
              >
                Curriculum
              </Link>
            </li>
            <li>
              <Link
                to="/alumni"
                className="hover:text-cyan-300 transition-colors"
              >
                Alumni
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-cyan-300 transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/getstarted"
                className="ml-1 px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white font-semibold shadow-md hover:shadow-lg hover:brightness-110 transition-all"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
