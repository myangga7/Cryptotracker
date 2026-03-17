import { Link } from "react-router-dom";
import useWatchlistStore from "../../store/useWatchlistStore";
import { useState, useEffect } from "react";

const Header = () => {
  const { watchlist } = useWatchlistStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-slate-900/95 backdrop-blur-xl border-b border-blue-500/30 shadow-lg shadow-blue-500/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo with gradient and animation */}
          <Link to="/" className="group relative">
            <h1 className="text-3xl font-bold">
              <span className="gradient-text">Crypto</span>
              <span className="text-white group-hover:text-blue-400 transition-colors">
                Tracker
              </span>
            </h1>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300"></div>
          </Link>

          {/* Navigation with icons */}
          <nav>
            <ul className="flex space-x-2 md:space-x-4">
              <li>
                <Link
                  to="/"
                  className="relative px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-blue-500/20 transition-all duration-300 group flex items-center space-x-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  <span className="hidden md:inline">Home</span>
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </Link>
              </li>

              <li>
                <Link
                  to="/watchlist"
                  className="relative px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-blue-500/20 transition-all duration-300 group flex items-center space-x-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                    />
                  </svg>
                  <span className="hidden md:inline">Watchlist</span>
                  {watchlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-linear-to-r from-blue-500 to-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                      {watchlist.length}
                    </span>
                  )}
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="relative px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-blue-500/20 transition-all duration-300 group flex items-center space-x-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="hidden md:inline">About</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
