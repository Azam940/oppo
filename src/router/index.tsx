import { Routes, Route } from "react-router-dom";
import AboutOppo from "@/pages/HomePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AboutOppo />} />
      <Route path="*" element={<div className="text-2xl p-4 text-red-500">404 - Page Not Found</div>} />
    </Routes>
  );
}
