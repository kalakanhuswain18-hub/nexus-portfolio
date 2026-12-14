
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";

import Work from "./pages/Work";
import Message from "./pages/Message";
import NEXA from "./components/NEXA";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
      </main>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050807] pt-[76px]">
        <Contact />
      </main>
    </>
  );
}

function MessagePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#050807] pt-[76px]">
        <Message />
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/message" element={<MessagePage />} />
      </Routes>

      {/* Global NEXA Assistant */}
      <NEXA />
    </BrowserRouter>
  );
}

export default App;
