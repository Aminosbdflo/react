import React, { useState, useEffect } from "react";
import Particles from "./Lightning";
import Hero from "./components/portfolio/Herosection";
import Navbar from "./components/portfolio/Navbar";
import { gsap } from "gsap";
import LiquidChrome from "./Lightning";
import Lightning from "./Lightning";
import {
  ScrollTrigger,
  CustomEase,
  CustomBounce,
  CustomWiggle,
} from "gsap/all";

gsap.registerPlugin(ScrollTrigger, CustomEase, CustomBounce, CustomWiggle);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    gsap.to(".nav", {
      y: 30,
      duration: 0.8,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: ".nav",
        start: "top top",
        end: "bottom top",
        toggleActions: "play reverse play reverse",
        scroller: "body",
      },
    });
  }, []);

  return (
    <div style={{ width: "100%", height: 3000, position: "relative" }}>
      <Lightning hue={220} xOffset={0} speed={1} intensity={1} size={1} />
    </div>
  );
}

export default App;
