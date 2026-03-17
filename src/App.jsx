import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Notification from "./components/common/Notification";
import ErrorBoundary from "./components/common/ErrorBoundary";
import HomePage from "./pages/HomePage";
import CoinDetailPage from "./pages/CoinDetailPage";
import WatchlistPage from "./pages/WatchlistPage";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div className="min-h-screen bg-slate-900">
          <Header />
          <Notification />
          <Routes>
            <Route
              path="/"
              element={
                <ErrorBoundary>
                  <HomePage />
                </ErrorBoundary>
              }
            />
            <Route
              path="/coin/:coinId"
              element={
                <ErrorBoundary>
                  <CoinDetailPage />
                </ErrorBoundary>
              }
            />
            <Route
              path="/watchlist"
              element={
                <ErrorBoundary>
                  <WatchlistPage />
                </ErrorBoundary>
              }
            />
            <Route
              path="/about"
              element={
                <ErrorBoundary>
                  <AboutPage />
                </ErrorBoundary>
              }
            />
          </Routes>
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
