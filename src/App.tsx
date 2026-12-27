import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Story from "./pages/Story";

export default function App() {
  return (
    <Routes>
      {/* The cinematic 3D storyline is left untouched as its own full-screen route. */}
      <Route path="story" element={<Story />} />

      {/* Conventional single-page portfolio routes */}
      <Route index element={<Home />} />
      <Route path="about" element={<Home initialSection="about" />} />
      <Route path="skills" element={<Home initialSection="about" />} />
      <Route path="projects" element={<Home initialSection="projects" />} />
      <Route path="projects/:slug" element={<Home initialSection="projects" />} />
      <Route path="education" element={<Home initialSection="experience" />} />
      <Route path="contact" element={<Home initialSection="contact" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
