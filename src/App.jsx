// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SiteNavbar from './components/SiteNavbar';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Backend from "./pages/Backend";


export default function App() {
  return (
    <>
      <SiteNavbar />
      <ScrollToTop />
      <main className="container my-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/backend" element={<Backend />} />

        </Routes>
      </main>
    </>
  );
}
