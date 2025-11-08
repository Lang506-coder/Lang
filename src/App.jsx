import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppBar from "./components/AppBar";
import HomePage from "./pages/HomePages";
import AboutPage from "./pages/AboutPage";
import PricingPage from "./pages/PricingPage";
import CoursesPage from "./pages/CoursesPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
        <AppBar />
        <main className="max-w-7xl mx-auto p-6 sm:p-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/CoursesPage" element={<CoursesPage />} />
            <Route path="/PriscingPage" element={<PricingPage />} />
            <Route path="/AboutPage" element={<AboutPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
