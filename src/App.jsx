import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ContactForm from "./components/Contact";
import Products from "./components/Products";
import Footer from "./components/Footer";


const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  return (
    <div
      className="relative min-h-screen bg-cover bg-zinc-200 dark:bg-black bg-center bg-no-repeat text-slate-900 dark:text-slate-100"
      style={{ backgroundImage: "url('/')" }}
    >
      {/* <Navbar theme={theme} setTheme={setTheme} /> */}
         <Navbar theme={theme} setTheme={setTheme}/>
      <main>
       <Hero/>
       <AboutSection/>
       <Products/>
       <ContactForm/>
       <Footer/>
      </main>
    </div>
  );
}
