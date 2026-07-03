import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Internships from "./pages/Internships";
import Skills from "./pages/Skills";
import DSA from "./pages/DSA";
import Resume from "./pages/Resume";


export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/dsa" element={<DSA />} />
        <Route path="/resume" element={<Resume />} />

      </Route>
    </Routes>
  );
}