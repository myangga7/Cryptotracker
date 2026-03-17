import axios from "axios";

// ============================================
// KONFIGURASI DARI .env
// ============================================

// Ambil API Key dari file .env
// Pastikan file .env sudah dibuat dengan isi: VITE_COINCAP_API_KEY=your_api_key_here
const COINCAP_API_KEY = import.meta.env.VITE_COINCAP_API_KEY;
const COINCAP_BASE_URL = "https://rest.coincap.io/v3";

// ============================================
// VALIDASI API KEY
// ============================================

// Cek apakah API Key tersedia (untuk debugging)
console.log(
  "%c🔑 CoinCap API Key Status:",
  "color: yellow; font-weight: bold",
  COINCAP_API_KEY ? "✅ Found" : "❌ Not Found",
);

// Jika tidak ada API Key, beri pesan error yang jelas
if (!COINCAP_API_KEY) {
  console.error(
    "%c🚨 API KEY TIDAK DITEMUKAN!\n" +
      "Buat file .env di root folder dan tambahkan:\n" +
      "VITE_COINCAP_API_KEY=your_api_key_here\n\n" +
      "Dapatkan API Key gratis di: https://pro.coincap.io/",
    "color: red; font-size: 14px; font-weight: bold; background-color: black; padding: 10px;",
  );
}

// ============================================
// DATA DUMMY (FALLBACK)
// ============================================

const DUMMY_COINS = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "btc",
    image: "https://assets.coincap.io/assets/icons/btc@2x.png",
    current_price: 65432.1,
    price_change_percentage_24h: 2.5,
    market_cap: 1200000000000,
    rank: 1,
    volume_24h: 25000000000,
    supply: 19000000,
    maxSupply: 21000000,
    vwap24Hr: 65000,
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "eth",
    image: "https://assets.coincap.io/assets/icons/eth@2x.png",
    current_price: 3456.78,
    price_change_percentage_24h: -1.2,
    market_cap: 400000000000,
    rank: 2,
    volume_24h: 15000000000,
    supply: 120000000,
    maxSupply: null,
    vwap24Hr: 3400,
  },
  {
    id: "binancecoin",
    name: "Binance Coin",
    symbol: "bnb",
    image: "https://assets.coincap.io/assets/icons/bnb@2x.png",
    current_price: 456.78,
    price_change_percentage_24h: 0.8,
    market_cap: 70000000000,
    rank: 3,
    volume_24h: 2000000000,
    supply: 150000000,
    maxSupply: 200000000,
    vwap24Hr: 455,
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "sol",
    image: "https://assets.coincap.io/assets/icons/sol@2x.png",
    current_price: 123.45,
    price_change_percentage_24h: 5.7,
    market_cap: 50000000000,
    rank: 4,
    volume_24h: 3000000000,
    supply: 400000000,
    maxSupply: null,
    vwap24Hr: 120,
  },
  {
    id: "cardano",
    name: "Cardano",
    symbol: "ada",
    image: "https://assets.coincap.io/assets/icons/ada@2x.png",
    current_price: 0.45,
    price_change_percentage_24h: -0.5,
    market_cap: 15000000000,
    rank: 5,
    volume_24h: 500000000,
    supply: 35000000000,
    maxSupply: 45000000000,
    vwap24Hr: 0.44,
  },
  {
    id: "ripple",
    name: "XRP",
    symbol: "xrp",
    image: "https://assets.coincap.io/assets/icons/xrp@2x.png",
    current_price: 0.56,
    price_change_percentage_24h: 1.2,
    market_cap: 30000000000,
    rank: 6,
    volume_24h: 1500000000,
    supply: 50000000000,
    maxSupply: 100000000000,
    vwap24Hr: 0.55,
  },
  {
    id: "dogecoin",
    name: "Dogecoin",
    symbol: "doge",
    image: "https://assets.coincap.io/assets/icons/doge@2x.png",
    current_price: 0.12,
    price_change_percentage_24h: -2.3,
    market_cap: 17000000000,
    rank: 7,
    volume_24h: 800000000,
    supply: 140000000000,
    maxSupply: null,
    vwap24Hr: 0.118,
  },
  {
    id: "polkadot",
    name: "Polkadot",
    symbol: "dot",
    image: "https://assets.coincap.io/assets/icons/dot@2x.png",
    current_price: 6.78,
    price_change_percentage_24h: 0.3,
    market_cap: 8000000000,
    rank: 8,
    volume_24h: 300000000,
    supply: 1200000000,
    maxSupply: null,
    vwap24Hr: 6.7,
  },
  {
    id: "avalanche",
    name: "Avalanche",
    symbol: "avax",
    image: "https://assets.coincap.io/assets/icons/avax@2x.png",
    current_price: 34.56,
    price_change_percentage_24h: 3.4,
    market_cap: 12000000000,
    rank: 9,
    volume_24h: 400000000,
    supply: 350000000,
    maxSupply: 720000000,
    vwap24Hr: 34,
  },
  {
    id: "chainlink",
    name: "Chainlink",
    symbol: "link",
    image: "https://assets.coincap.io/assets/icons/link@2x.png",
    current_price: 14.56,
    price_change_percentage_24h: -0.7,
    market_cap: 8500000000,
    rank: 10,
    volume_24h: 350000000,
    supply: 580000000,
    maxSupply: 1000000000,
    vwap24Hr: 14.5,
  },
];

// Fungsi untuk generate dummy chart data
const generateDummyChartData = (coinId, days = 7) => {
  const prices = [];
  const now = Date.now();
  const coin = DUMMY_COINS.find((c) => c.id === coinId) || DUMMY_COINS[0];
  const basePrice = coin.current_price;

  const points = days * 24; // 24 points per day
  for (let i = points; i >= 0; i--) {
    const timestamp = now - i * 60 * 60 * 1000;
    const fluctuation = (Math.random() - 0.5) * 0.1; // -5% to +5%
    const price = basePrice * (1 + fluctuation);
    prices.push([timestamp, price]);
  }

  return { prices };
};

// ============================================
// BUAT INSTANCE AXIOS (JIKA API KEY ADA)
// ============================================

let api = null;

if (COINCAP_API_KEY) {
  api = axios.create({
    baseURL: COINCAP_BASE_URL,
    timeout: 15000,
    headers: {
      Authorization: `Bearer ${COINCAP_API_KEY}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  // ============================================
  // INTERCEPTOR UNTUK HANDLE ERROR
  // ============================================
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        const status = error.response.status;
        const errorMessage = error.response.data?.error || "Terjadi kesalahan";

        console.error("CoinCap API Error:", {
          status,
          message: errorMessage,
          data: error.response.data,
        });

        if (status === 401) {
          throw new Error(
            "API Key tidak valid. Periksa kembali API Key Anda di file .env",
          );
        }
        if (status === 429) {
          throw new Error(
            "Batas kredit API habis. Gunakan data dummy sebagai fallback atau tunggu bulan depan.",
          );
        }
        throw new Error(`Error (${status}): ${errorMessage}`);
      } else if (error.request) {
        console.error("No response from CoinCap server");
        throw new Error("Tidak dapat terhubung ke server CoinCap.");
      } else {
        throw new Error("Terjadi kesalahan: " + error.message);
      }
    },
  );
} else {
  console.log(
    "%c📦 Menggunakan DATA DUMMY (karena tidak ada API Key)",
    "color: orange; font-weight: bold",
  );
}

// ============================================
// HELPER FUNCTIONS
// ============================================

const formatPrice = (price) => {
  if (!price && price !== 0) return 0;
  return parseFloat(price);
};

const getCoinImage = (symbol) => {
  if (!symbol) return "https://assets.coincap.io/assets/icons/btc@2x.png";
  return `https://assets.coincap.io/assets/icons/${symbol.toLowerCase()}@2x.png`;
};

// ============================================
// FUNGSI GET TOP COINS (YANG SUDAH DIPERBAIKI)
// ============================================

export const getTopCoins = async () => {
  try {
    // Jika tidak ada API Key, langsung return dummy data
    if (!api) {
      console.log(
        "%c🔴 No API Key, returning dummy coins",
        "color: orange; font-weight: bold",
      );
      return DUMMY_COINS;
    }

    console.log(
      "%c📡 Fetching top coins from CoinCap API...",
      "color: blue; font-weight: bold",
    );

    const response = await api.get("/assets", {
      params: {
        limit: 10,
        sort: "marketCapUsd",
        sortDir: "desc",
      },
    });

    // Log response untuk debugging
    console.log("%c✅ API Response Status:", "color: green", response.status);
    console.log("%c✅ API Response Data:", "color: green", response.data);

    const assets = response.data?.data;

    if (!assets || !Array.isArray(assets)) {
      console.error(
        "%c❌ Invalid response format - no assets array",
        "color: red",
      );
      throw new Error("Invalid response format");
    }

    if (assets.length === 0) {
      console.error("%c❌ Assets array is empty", "color: red");
      throw new Error("No assets returned");
    }

    // Mapping data dengan field LENGKAP agar terdeteksi sebagai real data
    const mappedCoins = assets.map((asset) => ({
      id: asset.id || "unknown",
      name: asset.name || "Unknown",
      symbol: (asset.symbol || "unknown").toLowerCase(),
      image: getCoinImage(asset.symbol),
      current_price: formatPrice(asset.priceUsd),
      price_change_percentage_24h: formatPrice(asset.changePercent24Hr),
      market_cap: formatPrice(asset.marketCapUsd),
      rank: parseInt(asset.rank) || 999,
      volume_24h: formatPrice(asset.volumeUsd24Hr),
      // Field tambahan untuk deteksi real data
      supply: asset.supply ? formatPrice(asset.supply) : null,
      maxSupply: asset.maxSupply ? formatPrice(asset.maxSupply) : null,
      vwap24Hr: asset.vwap24Hr ? formatPrice(asset.vwap24Hr) : null,
      // Tambahkan explorer untuk deteksi tambahan
      explorer: asset.explorer || null,
    }));

    console.log(
      "%c✅ Mapped coins:",
      "color: green",
      mappedCoins.length,
      "coins",
    );
    console.log("Sample first coin:", mappedCoins[0]);

    return mappedCoins;
  } catch (error) {
    console.error("%c❌ Error fetching from CoinCap:", "color: red", error);

    // Log detail error
    if (error.response) {
      console.error("Error response status:", error.response.status);
      console.error("Error response data:", error.response.data);
    }

    console.log(
      "%c📦 Falling back to dummy data",
      "color: orange; font-weight: bold",
    );
    return DUMMY_COINS;
  }
};

// ============================================
// FUNGSI GET COIN DETAIL
// ============================================

export const getCoinDetail = async (coinId) => {
  try {
    // Jika tidak ada API Key, cari di dummy data
    if (!api) {
      console.log(`No API Key, searching ${coinId} in dummy data`);
      const dummyCoin =
        DUMMY_COINS.find((c) => c.id === coinId) || DUMMY_COINS[0];

      return {
        id: dummyCoin.id,
        name: dummyCoin.name,
        symbol: dummyCoin.symbol,
        image: { large: dummyCoin.image },
        market_cap_rank: dummyCoin.rank,
        market_data: {
          current_price: { usd: dummyCoin.current_price },
          market_cap: { usd: dummyCoin.market_cap },
          total_volume: { usd: dummyCoin.volume_24h },
          price_change_percentage_24h: dummyCoin.price_change_percentage_24h,
          circulating_supply: dummyCoin.supply,
          max_supply: dummyCoin.maxSupply,
          ath: { usd: dummyCoin.current_price * 1.5 },
          atl: { usd: dummyCoin.current_price * 0.1 },
          ath_change_percentage: { usd: -33.3 },
          atl_change_percentage: { usd: 900 },
        },
        description: {
          en: `${dummyCoin.name} (${dummyCoin.symbol.toUpperCase()}) is a cryptocurrency with a current price of $${dummyCoin.current_price.toFixed(2)}. It ranks #${dummyCoin.rank} by market cap with a market capitalization of $${(dummyCoin.market_cap / 1e9).toFixed(2)} billion.`,
        },
        links: {
          homepage: [`https://coincap.io/assets/${dummyCoin.id}`],
        },
      };
    }

    console.log(`Fetching detail for ${coinId} from CoinCap...`);

    const response = await api.get(`/assets/${coinId}`);
    const asset = response.data?.data;

    if (!asset) throw new Error("Asset not found");

    return {
      id: asset.id,
      name: asset.name,
      symbol: asset.symbol.toLowerCase(),
      image: {
        large: getCoinImage(asset.symbol),
        small: getCoinImage(asset.symbol),
        thumb: getCoinImage(asset.symbol),
      },
      market_cap_rank: parseInt(asset.rank) || 999,
      market_data: {
        current_price: { usd: formatPrice(asset.priceUsd) },
        market_cap: { usd: formatPrice(asset.marketCapUsd) },
        total_volume: { usd: formatPrice(asset.volumeUsd24Hr) },
        price_change_percentage_24h: formatPrice(asset.changePercent24Hr),
        circulating_supply: asset.supply ? formatPrice(asset.supply) : null,
        max_supply: asset.maxSupply ? formatPrice(asset.maxSupply) : null,
        ath: {
          usd: formatPrice(asset.vwap24Hr) || formatPrice(asset.priceUsd) * 1.5,
        },
        atl: { usd: formatPrice(asset.priceUsd) * 0.1 },
        ath_change_percentage: { usd: -33.3 },
        atl_change_percentage: { usd: 900 },
      },
      description: {
        en: `${asset.name} (${asset.symbol}) is a cryptocurrency with a current price of $${formatPrice(asset.priceUsd).toFixed(2)}. It ranks #${asset.rank} by market cap with a market capitalization of $${(formatPrice(asset.marketCapUsd) / 1e9).toFixed(2)} billion.`,
      },
      links: {
        homepage: [`https://coincap.io/assets/${asset.id}`],
      },
    };
  } catch (error) {
    console.error("Error fetching coin detail:", error);

    // Fallback ke dummy data
    console.log("Falling back to dummy data for detail");
    const dummyCoin =
      DUMMY_COINS.find((c) => c.id === coinId) || DUMMY_COINS[0];
    return {
      id: dummyCoin.id,
      name: dummyCoin.name,
      symbol: dummyCoin.symbol,
      image: { large: dummyCoin.image },
      market_cap_rank: dummyCoin.rank,
      market_data: {
        current_price: { usd: dummyCoin.current_price },
        market_cap: { usd: dummyCoin.market_cap },
        total_volume: { usd: dummyCoin.volume_24h },
        price_change_percentage_24h: dummyCoin.price_change_percentage_24h,
        circulating_supply: dummyCoin.supply,
        max_supply: dummyCoin.maxSupply,
        ath: { usd: dummyCoin.current_price * 1.5 },
        atl: { usd: dummyCoin.current_price * 0.1 },
      },
      description: {
        en: `${dummyCoin.name} (${dummyCoin.symbol.toUpperCase()}) is a cryptocurrency with a current price of $${dummyCoin.current_price.toFixed(2)}. It ranks #${dummyCoin.rank} by market cap.`,
      },
    };
  }
};

// ============================================
// FUNGSI GET MARKET CHART
// ============================================

export const getCoinMarketChart = async (coinId, days = 7) => {
  try {
    // Jika tidak ada API Key, generate dummy chart data
    if (!api) {
      console.log(`No API Key, generating dummy chart for ${coinId}`);
      return generateDummyChartData(coinId, days);
    }

    console.log(`Fetching chart for ${coinId} (${days} days)...`);

    // Tentukan interval berdasarkan days
    let interval = "h1";
    if (days <= 2) interval = "m15";
    else if (days <= 7) interval = "h1";
    else if (days <= 30) interval = "h2";
    else interval = "d1";

    const now = Date.now();
    const start = now - days * 24 * 60 * 60 * 1000;

    const response = await api.get("/candles", {
      params: {
        exchange: "coinbase",
        interval: interval,
        baseId: coinId,
        quoteId: "tether",
        start: start,
        end: now,
      },
    });

    const candles = response.data?.data;

    if (!candles || !Array.isArray(candles) || candles.length === 0) {
      console.log("No chart data from API, using dummy");
      return generateDummyChartData(coinId, days);
    }

    const prices = candles
      .map((candle) => [
        candle.period || candle.openTime || Date.now(),
        parseFloat(candle.close || candle.price || 0),
      ])
      .filter((item) => item[1] > 0);

    return { prices };
  } catch (error) {
    console.error("Error fetching chart:", error);
    console.log("Falling back to dummy chart data");
    return generateDummyChartData(coinId, days);
  }
};

// ============================================
// FUNGSI SEARCH COINS
// ============================================

export const searchCoins = async (query) => {
  if (!query || query.length < 2) return [];

  try {
    // Selalu gunakan dummy data untuk search (lebih hemat credit)
    // Karena search di API asli boros credit
    console.log(`Searching for "${query}" in dummy data...`);

    const results = DUMMY_COINS.filter(
      (coin) =>
        coin.name.toLowerCase().includes(query.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(query.toLowerCase()),
    ).slice(0, 10);

    return results.map((coin) => ({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      thumb: coin.image,
      market_cap_rank: coin.rank,
    }));
  } catch (error) {
    console.error("Error searching coins:", error);
    return [];
  }
};

// ============================================
// FUNGSI TRENDING COINS
// ============================================

export const getTrendingCoins = async () => {
  try {
    // Gunakan dummy data dengan random sort untuk simulasi trending
    const shuffled = [...DUMMY_COINS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 7).map((coin, index) => ({
      item: {
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        thumb: coin.image,
        market_cap_rank: coin.rank,
        data: {
          price: coin.current_price,
          price_change_percentage_24h: coin.price_change_percentage_24h,
        },
      },
    }));
  } catch (error) {
    console.error("Error getting trending:", error);
    return [];
  }
};

// ============================================
// FUNGSI GLOBAL DATA
// ============================================

export const getGlobalData = async () => {
  try {
    // Hitung dari dummy data
    const totalMarketCap = DUMMY_COINS.reduce(
      (sum, coin) => sum + coin.market_cap,
      0,
    );
    const totalVolume = DUMMY_COINS.reduce(
      (sum, coin) => sum + coin.volume_24h,
      0,
    );

    const btc = DUMMY_COINS[0];
    const eth = DUMMY_COINS[1];

    const btcDominance = (btc.market_cap / totalMarketCap) * 100;
    const ethDominance = (eth.market_cap / totalMarketCap) * 100;

    return {
      total_market_cap: { usd: totalMarketCap },
      total_volume: { usd: totalVolume },
      market_cap_percentage: {
        btc: btcDominance,
        eth: ethDominance,
        usdt: 5,
        bnb: 3,
        sol: 2,
        xrp: 2,
        others: 100 - (btcDominance + ethDominance + 12),
      },
      market_cap_change_percentage_24h_usd: 2.5,
      active_cryptocurrencies: DUMMY_COINS.length,
    };
  } catch (error) {
    console.error("Error getting global data:", error);
    return null;
  }
};

// ============================================
// WEB SOCKET UNTUK REAL-TIME
// ============================================

export const createWebSocketConnection = (coinIds, onPriceUpdate) => {
  if (!coinIds || coinIds.length === 0) return null;

  console.log("Creating WebSocket connection for real-time updates...");

  // WebSocket untuk CoinCap
  const wsUrl = `wss://ws.coincap.io/prices?assets=${coinIds.join(",")}`;
  const ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    console.log("✅ WebSocket connected for real-time updates");
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onPriceUpdate(data);
    } catch (error) {
      console.error("Error parsing WebSocket message:", error);
    }
  };

  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };

  ws.onclose = () => {
    console.log("WebSocket disconnected");
  };

  // Return function untuk disconnect
  return () => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.close();
    }
  };
};

// ============================================
// EXPORT SEMUA FUNGSI
// ============================================

export default {
  getTopCoins,
  getCoinDetail,
  getCoinMarketChart,
  searchCoins,
  getTrendingCoins,
  getGlobalData,
  createWebSocketConnection,
};
