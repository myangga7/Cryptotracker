import { useState, useEffect } from "react";

const Notification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Listen untuk event watchlist update
    const handleWatchlistUpdate = (event) => {
      const { type, coin } = event.detail;
      let message = "";

      switch (type) {
        case "add":
          message = `✨ ${coin} ditambahkan ke watchlist`;
          break;
        case "remove":
          message = `🗑️ ${coin} dihapus dari watchlist`;
          break;
        case "clear":
          message = "🧹 Semua item dihapus dari watchlist";
          break;
        default:
          message = "Watchlist diupdate";
      }

      // Tambah notifikasi baru
      const newNotification = {
        id: Date.now(),
        message,
        type: type === "remove" ? "error" : "success",
      };

      setNotifications((prev) => [newNotification, ...prev].slice(0, 3));

      // Auto hide setelah 3 detik
      setTimeout(() => {
        setNotifications((prev) =>
          prev.filter((n) => n.id !== newNotification.id),
        );
      }, 3000);
    };

    window.addEventListener("watchlist-update", handleWatchlistUpdate);

    return () => {
      window.removeEventListener("watchlist-update", handleWatchlistUpdate);
    };
  }, []);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`px-4 py-3 rounded-lg shadow-lg animate-slide-in ${
            notification.type === "success"
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}
        >
          {notification.message}
        </div>
      ))}
    </div>
  );
};

export default Notification;
