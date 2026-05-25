import React from "react";
import ReactDOM from "react-dom/client";

import "./styles.css";

import { Navbar } from "./components/site/Navbar";
import { Hero } from "./components/site/Hero";
import { About } from "./components/site/About";
import { Services } from "./components/site/Services";
import { WhyUs } from "./components/site/WhyUs";
import { Contact } from "./components/site/Contact";
import { Footer } from "./components/site/Footer";
import { CompanyInfo } from "./components/site/CompanyInfo";

function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        <Hero />
        <About />
        <CompanyInfo />
        <Services />
        <WhyUs />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);