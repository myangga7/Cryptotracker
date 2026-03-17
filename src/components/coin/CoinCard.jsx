import { useNavigate } from "react-router-dom";
import { useState } from "react";
import useWatchlistStore from "../../store/useWatchlistStore";

const CoinCard = ({ coin }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { addToWatchlist, removeFromWatchlist, isInWatchlist } =
    useWatchlistStore();
  const inWatchlist = isInWatchlist(coin.id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
    }).format(price);
  };

  const formatMarketCap = (marketCap) => {
    if (marketCap > 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    }
    if (marketCap > 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return formatPrice(marketCap);
  };

  const priceChangeColor =
    coin.price_change_percentage_24h >= 0
      ? "text-green-400 bg-green-500/10 border-green-500/20"
      : "text-red-400 bg-red-500/10 border-red-500/20";

  const handleCardClick = (e) => {
    if (e.target.closest(".watchlist-btn")) return;
    navigate(`/coin/${coin.id}`);
  };

  const handleWatchlistClick = (e) => {
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(coin.id);
    } else {
      addToWatchlist(coin);
    }
  };

  return (
    <div
      className="group relative bg-linear-to-brrom-slate-800/90 to-slate-900/90 backdrop-blur-sm rounded-xl p-5 hover:from-slate-800 hover:to-slate-900 transition-all duration-500 cursor-pointer border border-slate-700/50 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20 hover-lift"
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 rounded-xl bg-linear-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500"></div>

      {/* Rank badge */}
      <div className="absolute -top-2 -left-2 w-8 h-8 bg-linear-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg">
        #{coin.rank || "?"}
      </div>

      {/* Watchlist button with animation */}
      <button
        onClick={handleWatchlistClick}
        className={`watchlist-btn absolute top-3 right-3 p-2.5 rounded-xl transition-all duration-300 transform ${
          inWatchlist
            ? "bg-linear-to-r from-yellow-500 to-orange-500 text-white scale-110 shadow-lg shadow-yellow-500/30"
            : "bg-slate-700/50 text-slate-400 opacity-0 group-hover:opacity-100 hover:scale-110 hover:bg-slate-600"
        }`}
      >
        <svg
          className="w-5 h-5"
          fill={inWatchlist ? "currentColor" : "none"}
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
      </button>

      <div className="flex items-center space-x-4 mt-4">
        {/* Coin image with fallback */}
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <img
            src={
              imageError
                ? `https://cryptologos.cc/logos/${coin.id}-logo.png`
                : coin.image
            }
            alt={coin.name}
            className="relative w-16 h-16 rounded-full border-2 border-transparent group-hover:border-blue-500 transition-all duration-300"
            onError={() => setImageError(true)}
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">
                {coin.name}
              </h3>
              <p className="text-slate-400 text-sm uppercase tracking-wider">
                {coin.symbol}
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold text-lg text-white">
                {formatPrice(coin.current_price)}
              </p>
              <div
                className={`inline-block px-2 py-1 rounded-lg text-xs font-semibold border ${priceChangeColor}`}
              >
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional info on hover with animation */}
      <div
        className={`mt-4 pt-4 border-t border-slate-700/50 grid grid-cols-2 gap-2 transition-all duration-500 ${
          isHovered
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="text-sm">
          <p className="text-slate-400">Market Cap</p>
          <p className="font-semibold text-white">
            {formatMarketCap(coin.market_cap)}
          </p>
        </div>
        <div className="text-sm">
          <p className="text-slate-400">Volume 24h</p>
          <p className="font-semibold text-white">
            {formatMarketCap(coin.volume_24h || coin.market_cap * 0.1)}
          </p>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-xl"></div>
    </div>
  );
};

export default CoinCard;
