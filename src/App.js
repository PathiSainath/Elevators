import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Product from "./Components/Product";
import Accessories from "./Components/Accessories";
import ScrollToTopButton from "./Components/ScrollToTopButton"; // 👈 add this import

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar (Top Section) */}
        <Navbar />

        {/* Page Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product" element={<Product />} />
            <Route path="/accessories" element={<Accessories />} />
          </Routes>
        </main>

        {/* Footer (Bottom Section) */}
        <Footer />

        {/* Scroll To Top Floating Button */}
        <ScrollToTopButton />
      </div>
    </Router>
  );
}

export default App;
