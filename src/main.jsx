import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Properties from "./pages/Properties.jsx";
import Property from "./pages/Property.jsx";
import Neighbourhoods from "./pages/Neighbourhoods.jsx";
import About from "./pages/About.jsx";
import Mortgage from "./pages/Mortgage.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import Legal from "./pages/Legal.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="properties" element={<Properties />} />
          <Route path="properties/:id" element={<Property />} />
          <Route path="neighbourhoods" element={<Neighbourhoods />} />
          <Route path="about" element={<About />} />
          <Route path="mortgage" element={<Mortgage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal page="privacy" />} />
          <Route path="terms" element={<Legal page="terms" />} />
          <Route path="fair-housing" element={<Legal page="fairHousing" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
