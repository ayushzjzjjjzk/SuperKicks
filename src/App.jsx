import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Footwear from "./pages/Footwear";
import Apparel from "./pages/Apparel";
import Sale from "./pages/Sale";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/footwear" element={<Footwear />} />
        <Route path="/apparel" element={<Apparel />} />
        <Route path="/sale" element={<Sale />} />
      </Routes>
    </>
  );
};

export default App;
