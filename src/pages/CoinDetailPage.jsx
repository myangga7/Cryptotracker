import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getCoinDetail, getCoinMarketChart } from "../services/api";
import SkeletonDetail from "../components/common/SkeletonDetail";
import LoadingSpinner from "../components/common/LoadingSpinner";
import PriceChart from "../components/chart/PriceChart";

const CoinDetailPage = () => {
  const { coinId } = useParams(); // Ambil ID dari URL
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeframe, setTimeframe] = useState(7); // Default 7 hari

  useEffect(() => {
    const fetchCoinData = async () => {
      try {
        setLoading(true);

        // Fetch detail coin dan chart data secara paralel
        const [coinDetail, chartDetail] = await Promise.all([
          getCoinDetail(coinId),
          getCoinMarketChart(coinId, timeframe),
        ]);

        setCoin(coinDetail);
        setChartData(chartDetail);
      } catch (err) {
        setError("Gagal mengambil data coin. Coba lagi nanti.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCoinData();
  }, [coinId, timeframe]);

  // Format harga
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
    }).format(price);
  };

  // Format persentase
  const formatPercentage = (value) => {
    return value?.toFixed(2) + "%";
  };

  // Tentukan warna berdasarkan nilai
  const getColor = (value) => {
    if (value > 0) return "text-green-400";
    if (value < 0) return "text-red-400";
    return "text-slate-400";
  };

  if (loading) return <SkeletonDetail />;
  if (error) return <div className="text-red-400 text-center p-8">{error}</div>;
  if (!coin) return <div className="text-center p-8">Coin tidak ditemukan</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <Link
        to="/"
        className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6"
      >
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        Kembali ke Daftar
      </Link>

      {/* Header Coin */}
      <div className="bg-slate-800 rounded-lg p-6 mb-6">
        <div className="flex items-center space-x-4">
          <img src={coin.image.large} alt={coin.name} className="w-16 h-16" />
          <div>
            <h1 className="text-3xl font-bold">{coin.name}</h1>
            <p className="text-slate-400 text-xl uppercase">{coin.symbol}</p>
          </div>
        </div>

        {/* Harga Saat Ini */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-700 rounded-lg p-4">
            <p className="text-slate-400 text-sm">Harga Saat Ini</p>
            <p className="text-2xl font-bold">
              {formatPrice(coin.market_data.current_price.usd)}
            </p>
          </div>

          <div className="bg-slate-700 rounded-lg p-4">
            <p className="text-slate-400 text-sm">Perubahan 24 Jam</p>
            <p
              className={`text-2xl font-bold ${getColor(coin.market_data.price_change_percentage_24h)}`}
            >
              {formatPercentage(coin.market_data.price_change_percentage_24h)}
            </p>
          </div>

          <div className="bg-slate-700 rounded-lg p-4">
            <p className="text-slate-400 text-sm">Market Cap</p>
            <p className="text-2xl font-bold">
              {formatPrice(coin.market_data.market_cap.usd)}
            </p>
          </div>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="mb-4 flex space-x-2">
        {[1, 7, 30, 90].map((days) => (
          <button
            key={days}
            onClick={() => setTimeframe(days)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              timeframe === days
                ? "bg-blue-500 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            {days} {days === 1 ? "Hari" : "Hari"}
          </button>
        ))}
      </div>

      {/* Chart */}
      <PriceChart data={chartData} />

      {/* Info Tambahan */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Ranking</p>
          <p className="text-xl font-bold">#{coin.market_cap_rank}</p>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Volume 24h</p>
          <p className="text-xl font-bold">
            {formatPrice(coin.market_data.total_volume.usd)}
          </p>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-slate-400 text-sm">All Time High</p>
          <p className="text-xl font-bold">
            {formatPrice(coin.market_data.ath.usd)}
          </p>
          <p
            className={`text-sm ${getColor(coin.market_data.ath_change_percentage.usd)}`}
          >
            {formatPercentage(coin.market_data.ath_change_percentage.usd)}
          </p>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-slate-400 text-sm">All Time Low</p>
          <p className="text-xl font-bold">
            {formatPrice(coin.market_data.atl.usd)}
          </p>
          <p
            className={`text-sm ${getColor(coin.market_data.atl_change_percentage.usd)}`}
          >
            {formatPercentage(coin.market_data.atl_change_percentage.usd)}
          </p>
        </div>
      </div>

      {/* Deskripsi */}
      {coin.description.en && (
        <div className="mt-6 bg-slate-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Tentang {coin.name}</h2>
          <p className="text-slate-300 leading-relaxed">
            {coin.description.en.replace(/<[^>]*>/g, "").substring(0, 500)}
            {coin.description.en.length > 500 ? "..." : ""}
          </p>
        </div>
      )}
    </div>
  );
};

export default CoinDetailPage;
