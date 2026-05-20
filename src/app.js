import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MainPage } from "./pages/main-page";
import { Header } from "./components/layout/header";
import { SearchPage } from "./pages/search-page";
import { FilteredByCategoryPage } from "./pages/filtered-by-category-page";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ModalCart } from "./components/modal-cart";

export function App() {
  const [isModalCartOpen, setIsModalCartOpen] = useState(false);

  const handleOpenModalCart = () => {
    setIsModalCartOpen(true);
  };

  const handleCloseModalCart = () => {
    setIsModalCartOpen(false);
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen font-custom">
        <Header handleOpenModalCart={handleOpenModalCart} />
        <AnimatePresence>
          {isModalCartOpen ? (
            <ModalCart onClose={handleCloseModalCart} />
          ) : null}
        </AnimatePresence>
        <Routes>
          <Route
            path="/"
            element={<MainPage handleOpenModalCart={handleOpenModalCart} />}
          />
          <Route
            path="/products/:category"
            element={<FilteredByCategoryPage />}
          />
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
