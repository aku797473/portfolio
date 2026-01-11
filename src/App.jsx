import React, { useState } from "react";
import PageLoader from "./components/PageLoader";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <PageLoader onFinish={() => setLoading(false)} />
      ) : (
        <div className="relative">
          <Navbar className="fixed top-0 w-full z-50" />

          <main className="pt-24">
            <section id="home">
              <Home />
            </section>

            <section id="about">
              <About />
            </section>

            <section id="projects">
              <Projects />
            </section>

            <section id="contact">
              <Contact />
            </section>

            <Footer />
          </main>
        </div>
      )}
    </>
  );
}
