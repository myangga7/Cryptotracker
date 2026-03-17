import { useState, useEffect } from "react";
import { getTopCoins } from "../services/api";
import CoinCard from "../components/coin/CoinCard";
import SkeletonCard from "../components/common/SkeletonCard";

const HomePage = () => {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [apiStatus, setApiStatus] = useState("loading");

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getTopCoins();

        if (data && data.length > 0) {
          const hasRealApiFields =
            data[0]?.vwap24Hr !== undefined || data[0]?.supply !== undefined;

          setApiStatus(hasRealApiFields ? "success" : "dummy");
          setCoins(data);
          setFilteredCoins(data);
        }
      } catch (err) {
        setError(err.message);
        setApiStatus("error");
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  useEffect(() => {
    if (searchTerm === "") {
      setFilteredCoins(coins);
    } else {
      const filtered = coins.filter(
        (coin) =>
          coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredCoins(filtered);
    }
  }, [searchTerm, coins]);

  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section with Gradient */}
      <div className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 pt-32 pb-16 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Crypto</span>
              <span className="text-white">Tracker</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
              Real-time cryptocurrency prices, interactive charts, and personal
              watchlist
            </p>

            {/* Status Badge */}
            <div className="flex justify-center mb-8">
              {apiStatus === "success" && (
                <div className="live-pulse inline-flex items-center space-x-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full border border-green-500/30">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
                  <span className="w-2 h-2 bg-green-400 rounded-full absolute"></span>
                  <span>Live Data from CoinCap</span>
                </div>
              )}
              {apiStatus === "dummy" && (
                <div className="inline-flex items-center space-x-2 bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full border border-yellow-500/30">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  <span>Demo Mode (Using Dummy Data)</span>
                </div>
              )}
            </div>

            {/* Search Bar with Glass Effect */}
            <div className="max-w-xl mx-auto">
              <div className="relative group">
                <div className="absolute -inset-1 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search cryptocurrency (e.g., bitcoin, ethereum)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-6 py-4 pl-14 bg-slate-800/90 backdrop-blur-xl border border-slate-700 rounded-2xl focus:outline-none focus:border-blue-500 text-white placeholder-slate-400 text-lg"
                  />
                  <svg
                    className="absolute left-5 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="bg-red-500/20 border border-red-500 rounded-2xl p-8 max-w-md mx-auto">
              <svg
                className="w-16 h-16 mx-auto text-red-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h2 className="text-2xl font-bold text-white mb-2">
                Connection Error
              </h2>
              <p className="text-red-200 mb-6">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-linear-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold gradient-text">
                  Market Overview
                </h2>
                <p className="text-slate-400 mt-2">
                  Showing {filteredCoins.length} cryptocurrencies
                </p>
              </div>

              {/* Market Stats Card */}
              <div className="glass-card px-6 py-3 rounded-2xl">
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-slate-400">24h Volume</p>
                    <p className="font-bold text-white">$45.2B</p>
                  </div>
                  <div className="w-px h-8 bg-slate-700"></div>
                  <div className="text-right">
                    <p className="text-sm text-slate-400">BTC Dominance</p>
                    <p className="font-bold text-white">52.3%</p>
                  </div>
                </div>
              </div>
            </div>

            {filteredCoins.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-slate-400 text-xl">
                  No cryptocurrencies found
                </p>
                <p className="text-slate-500 mt-2">
                  Try searching with different keywords
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCoins.map((coin) => (
                  <CoinCard key={coin.id} coin={coin} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-slate-500">
          <p>
            Data provided by{" "}
            <a
              href="https://coincap.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              CoinCap API
            </a>
          </p>
          <p className="text-sm mt-2">
            Angga © 2026 CryptoTracker. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
