import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Portfolio from "@/pages/Portfolio";
import Market from "@/pages/Market";
import Analysis from "@/pages/Analysis";
import Simulation from "@/pages/Simulation";
import Membership from "@/pages/Membership";
import Admin from "@/pages/Admin";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/market" element={<Market />} />
          <Route path="/analysis/:code" element={<Analysis />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}
