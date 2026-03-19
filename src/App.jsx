import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Marquee from "./components/Marquee/Marquee";
import TopBar from "./components/TopBar/TopBar";
import Header from "./components/Header/Header";
import MobileMenu from "./components/MobileMenu/MobileMenu";
import Footer from "./components/Footer/Footer";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import "./index.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Marquee />
        <TopBar />
        <Header onMenuOpen={() => setMenuOpen(true)} />
        <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
