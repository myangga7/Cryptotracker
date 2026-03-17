import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useWatchlistStore from "../store/useWatchlistStore";
import { getCoinMarketChart } from "../services/api";

const WatchlistPage = () => {
  const { watchlist, removeFromWatchlist, clearWatchlist } =
    useWatchlistStore();
  const [prices, setPrices] = useState({});
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Simulasi real-time price update
  useEffect(() => {
    const interval = setInterval(() => {
      const newPrices = {};
      watchlist.forEach((coin) => {
        const change = (Math.random() - 0.5) * 100;
        newPrices[coin.id] = {
          price: coin.current_price + change,
          change: (Math.random() - 0.5) * 5,
        };
      });
      setPrices(newPrices);
    }, 5000);

    return () => clearInterval(interval);
  }, [watchlist]);

  // Load chart data when coin selected
  useEffect(() => {
    if (selectedCoin) {
      setLoading(true);
      getCoinMarketChart(selectedCoin.id, 7)
        .then((data) => {
          setChartData(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [selectedCoin]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
    }).format(price);
  };

  const formatMarketCap = (marketCap) => {
    if (marketCap > 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`;
    if (marketCap > 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`;
    return formatPrice(marketCap);
  };

  const getPriceColor = (coin) => {
    const priceData = prices[coin.id];
    if (!priceData)
      return coin.price_change_percentage_24h >= 0
        ? "text-green-400"
        : "text-red-400";
    return priceData.change >= 0 ? "text-green-400" : "text-red-400";
  };

  const getCurrentPrice = (coin) => {
    const priceData = prices[coin.id];
    if (!priceData) return formatPrice(coin.current_price);
    return formatPrice(priceData.price);
  };

  const getPriceChange = (coin) => {
    const priceData = prices[coin.id];
    if (!priceData) return coin.price_change_percentage_24h?.toFixed(2) + "%";
    return priceData.change.toFixed(2) + "%";
  };

  // Calculate total value
  const totalValue = watchlist.reduce((sum, coin) => {
    const currentPrice = prices[coin.id]?.price || coin.current_price;
    return sum + currentPrice;
  }, 0);

  const avgChange =
    watchlist.reduce((sum, coin) => {
      const change =
        prices[coin.id]?.change || coin.price_change_percentage_24h;
      return sum + (change || 0);
    }, 0) / (watchlist.length || 1);

  const topGainer = watchlist.reduce(
    (max, coin) => {
      const change =
        prices[coin.id]?.change || coin.price_change_percentage_24h;
      return (change || 0) > (max.change || 0) ? { ...coin, change } : max;
    },
    { change: -Infinity },
  );

  if (watchlist.length === 0) {
    return (
      <div className="min-h-screen animated-bg">
        <div className="container mx-auto px-4 pt-32 pb-16">
          {/* Empty State with Animation */}
          <div className="max-w-2xl mx-auto text-center">
            <div className="relative mb-8">
              {/* Animated circles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-full animate-ping"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-full animate-pulse"></div>
              </div>

              {/* Star icon */}
              <div className="relative z-10 flex justify-center">
                <div className="w-32 h-32 bg-linear-to-r from-blue-500 to-purple-500 rounded-3xl rotate-45 flex items-center justify-center shadow-2xl float-animation">
                  <svg
                    className="w-16 h-16 text-white -rotate-45"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
              </div>
            </div>

            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Empty</span>
              <span className="text-white"> Watchlist</span>
            </h1>

            <p className="text-xl text-slate-300 mb-8">
              Start building your cryptocurrency portfolio by adding coins from
              the home page
            </p>

            <Link
              to="/"
              className="group relative inline-flex items-center space-x-3 bg-linear-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300"
            >
              <span>Explore Cryptocurrencies</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>

              {/* Glow effect */}
              <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-300"></div>
            </Link>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <div className="glass-card p-6 rounded-2xl">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Track Prices
                </h3>
                <p className="text-slate-400 text-sm">
                  Monitor real-time prices of your favorite cryptocurrencies
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  View Charts
                </h3>
                <p className="text-slate-400 text-sm">
                  Analyze price trends with interactive charts
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl">
                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-pink-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Get Alerts
                </h3>
                <p className="text-slate-400 text-sm">
                  Receive notifications when prices change
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 pt-32 pb-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="gradient-text">My</span>
                <span className="text-white"> Watchlist</span>
              </h1>
              <p className="text-xl text-slate-300">
                Track your favorite cryptocurrencies in real-time
              </p>
            </div>

            {/* Clear All Button */}
            <button
              onClick={clearWatchlist}
              className="group relative mt-4 md:mt-0 px-6 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 hover:bg-red-500/20 transition-all duration-300 flex items-center space-x-2"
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
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              <span>Clear All</span>

              {/* Glow effect */}
              <div className="absolute -inset-0.5 bg-linear-to-r from-red-500 to-pink-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-16">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-card p-6 rounded-2xl">
            <p className="text-sm text-slate-400 mb-2">Total Coins</p>
            <p className="text-3xl font-bold text-white">{watchlist.length}</p>
            <div className="mt-2 text-xs text-slate-500">in watchlist</div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <p className="text-sm text-slate-400 mb-2">Total Value</p>
            <p className="text-3xl font-bold gradient-text">
              {formatPrice(totalValue)}
            </p>
            <div className="mt-2 text-xs text-slate-500">estimated</div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <p className="text-sm text-slate-400 mb-2">Avg 24h Change</p>
            <p
              className={`text-3xl font-bold ${avgChange >= 0 ? "text-green-400" : "text-red-400"}`}
            >
              {avgChange.toFixed(2)}%
            </p>
            <div className="mt-2 text-xs text-slate-500">portfolio average</div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <p className="text-sm text-slate-400 mb-2">Top Gainer</p>
            <p className="text-xl font-bold text-white truncate">
              {topGainer.name || "N/A"}
            </p>
            {topGainer.change && (
              <p
                className={`text-sm ${topGainer.change >= 0 ? "text-green-400" : "text-red-400"}`}
              >
                {topGainer.change.toFixed(2)}%
              </p>
            )}
          </div>
        </div>

        {/* Live Indicator */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="relative">
            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          <span className="text-sm text-slate-300">
            Live updates every 5 seconds
          </span>
        </div>

        {/* Watchlist Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {watchlist.map((coin) => (
            <div
              key={coin.id}
              className={`group relative glass-card rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover-lift ${
                selectedCoin?.id === coin.id
                  ? "ring-2 ring-blue-500 shadow-2xl shadow-blue-500/30"
                  : ""
              }`}
              onClick={() => setSelectedCoin(coin)}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500"></div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    {/* Coin image with glow */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="relative w-14 h-14 rounded-full border-2 border-transparent group-hover:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {coin.name}
                      </h3>
                      <p className="text-sm text-slate-400 uppercase">
                        {coin.symbol}
                      </p>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWatchlist(coin.id);
                    }}
                    className="p-2 hover:bg-red-500/20 rounded-xl transition-all group/btn"
                  >
                    <svg
                      className="w-5 h-5 text-red-400 group-hover/btn:text-red-300 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>

                {/* Price info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Current Price</p>
                    <p className="text-xl font-bold text-white">
                      {getCurrentPrice(coin)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 mb-1">24h Change</p>
                    <p className={`text-xl font-bold ${getPriceColor(coin)}`}>
                      {getPriceChange(coin)}
                    </p>
                  </div>
                </div>

                {/* Market Cap & Volume */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50">
                  <div>
                    <p className="text-xs text-slate-400">Market Cap</p>
                    <p className="text-sm font-semibold text-white">
                      {formatMarketCap(coin.market_cap)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Volume 24h</p>
                    <p className="text-sm font-semibold text-white">
                      {formatMarketCap(
                        coin.volume_24h || coin.market_cap * 0.1,
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom gradient line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        {/* Chart Modal/Overlay */}
        {selectedCoin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl shadow-2xl overflow-hidden">
              {/* Close button */}
              <button
                onClick={() => setSelectedCoin(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-slate-800/80 backdrop-blur rounded-xl hover:bg-slate-700 transition-colors"
              >
                <svg
                  className="w-5 h-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Header */}
              <div className="p-6 border-b border-slate-800">
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedCoin.image}
                    alt={selectedCoin.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {selectedCoin.name}
                    </h2>
                    <p className="text-slate-400 uppercase">
                      {selectedCoin.symbol}
                    </p>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="p-6">
                {loading ? (
                  <div className="h-64 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                  </div>
                ) : chartData ? (
                  <div className="h-64">
                    {/* Simple price chart - bisa diganti dengan Recharts */}
                    <div className="h-full flex items-end space-x-1">
                      {chartData.prices.slice(0, 50).map((price, i) => {
                        const height =
                          (price[1] /
                            Math.max(...chartData.prices.map((p) => p[1]))) *
                          100;
                        return (
                          <div
                            key={i}
                            className="flex-1 bg-linear-to-t from-blue-500 to-purple-500 rounded-t hover:opacity-80 transition-opacity"
                            style={{ height: `${height}%` }}
                          ></div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-slate-400">
                    No chart data available
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-slate-800">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-slate-400">Current Price</p>
                    <p className="text-2xl font-bold text-white">
                      {getCurrentPrice(selectedCoin)}
                    </p>
                  </div>
                  <Link
                    to={`/coin/${selectedCoin.id}`}
                    className="px-6 py-3 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                  >
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WatchlistPage;
