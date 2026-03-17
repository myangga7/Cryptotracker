import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWatchlistStore = create(
  persist(
    (set, get) => ({
      watchlist: [],

      // Tambah coin ke watchlist
      addToWatchlist: (coin) => {
        const { watchlist } = get();
        // Cek apakah sudah ada
        const exists = watchlist.some((item) => item.id === coin.id);

        if (!exists) {
          set({ watchlist: [...watchlist, coin] });
          // Trigger notifikasi
          const event = new CustomEvent("watchlist-update", {
            detail: { type: "add", coin: coin.name },
          });
          window.dispatchEvent(event);
        }
      },

      // Hapus dari watchlist
      removeFromWatchlist: (coinId) => {
        const { watchlist } = get();
        const removedCoin = watchlist.find((c) => c.id === coinId);
        set({
          watchlist: watchlist.filter((coin) => coin.id !== coinId),
        });

        // Trigger notifikasi
        const event = new CustomEvent("watchlist-update", {
          detail: { type: "remove", coin: removedCoin?.name },
        });
        window.dispatchEvent(event);
      },

      // Cek apakah coin ada di watchlist
      isInWatchlist: (coinId) => {
        const { watchlist } = get();
        return watchlist.some((coin) => coin.id === coinId);
      },

      // Clear semua watchlist
      clearWatchlist: () => {
        set({ watchlist: [] });
        const event = new CustomEvent("watchlist-update", {
          detail: { type: "clear" },
        });
        window.dispatchEvent(event);
      },
    }),
    {
      name: "crypto-watchlist", // key di localStorage
      partialize: (state) => ({ watchlist: state.watchlist }),
    },
  ),
);

export default useWatchlistStore;
