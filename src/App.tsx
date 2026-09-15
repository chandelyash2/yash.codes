import Home from "@/pages/Home";
import ProjectCase from "@/pages/ProjectCase";
import { Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/:id" element={<ProjectCase />} />
      {/* Fallback route */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

