import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "@/sections/Header";
import { Main } from "@/sections/Main";
import { Footer } from "@/sections/Footer";
import { About } from "@/Pages/About";
import { Services } from "@/Pages/Services";
import { Contact } from "@/Pages/Contact";
import { NFC } from "@/Pages/NFC";
import { Login } from "@/Pages/Login";
import { Register } from "@/Pages/Register";
const HomePage = () => {
  return (
    // CHANGED: <body> to <div>
    <div className="text-[oklch(0.279_0.041_260.031)] text-base not-italic normal-nums font-normal accent-auto bg-white box-border caret-transparent block tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-ui_sans_serif">
      <div className="box-border caret-transparent">
        <div className="box-border caret-transparent flex flex-col min-h-[1000px]">
          <Header />
          <Main />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/nfc" element={<NFC />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
};
