import About from "@components/About";
import Contact from "@components/Contact";
import Footer from "@components/Footer";
import Hero from "@components/Hero";
import Navbar from "@components/Navbar";
import Projects from "@components/Projects";
import Skills from "@components/Skills";
import ParticlesBackground from "@components/ParticlesBackground";
import { Analytics } from "@vercel/analytics/react";

const sections = [
  { Component: Hero },
  { Component: Projects },
  { Component: Skills },
  { Component: About },
  { Component: Contact },
];

function App() {
  return (
    <>
      <div className="relative">
        <div className="absolute inset-0 z-0">
          <ParticlesBackground />
        </div>

        <div className="relative z-10">
          <Navbar />
          <main>
            {sections.map((section, index) => (
              <section.Component key={index} />
            ))}
          </main>
          <Footer />
        </div>
      </div>
      <Analytics />
    </>
  );
}

export default App;
