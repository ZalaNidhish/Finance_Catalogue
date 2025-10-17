import React, { useState, useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import gsap from "gsap";
import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import OurFeatures from "./OurFeatures.jsx";
import OurBrands from "./OurBrands.jsx";
import WhatPeapleSay from "./WhatPeapleSay.jsx";
import ContactUs from "./contactUs.jsx";
import Footer from "./Footer.jsx";
import FlashCard from "./FlashCard.jsx";
import { useGSAP } from "@gsap/react";

const Home = () => {
  const [showFlash, setShowFlash] = useState(true);
  const scrollRef = useRef(null);
  const locoRef = useRef(null);

  // Hide FlashCard after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowFlash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Initialize LocomotiveScroll after flash disappears
  useEffect(() => {
    if (showFlash) return; // wait until flash is gone
    if (locoRef.current) return; // already initialized

    locoRef.current = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      lerp: 0.09,
      smartphone: { smooth: true },
      tablet: { smooth: true },
    });

    return () => {
      if (locoRef.current) {
        locoRef.current.destroy();
        locoRef.current = null;
      }
    };
  }, [showFlash]);

let ballx = 0;
let bally = 0;

 useEffect(() => {
    const screen = document.querySelector(".screen");
    const ball = document.querySelector(".ball");

    const handleMove = (e) => {
      ballx = e.clientX;
      bally = e.clientY;
      gsap.to(ball, {
        x: ballx,
        y: bally,
        duration: 0.5,
        delay:0.1,
        ease: "power3.out",
      });
    };

    screen.addEventListener("mousemove", handleMove);

    return () => screen.removeEventListener("mousemove", handleMove);
  }, []);


  return (
    <div className="w-screen min-h-screen relative screen">
      {showFlash && (
        <div className="fixed noscroll inset-0 z-[9999] flex items-center justify-center">
          <FlashCard />
        </div>
      )}

        <div className="w-[90%] absolute top-0 z-999 flex items-center justify-center py-4 bg-white mx-[5%]">
          <Navbar />
        </div>

        <div className="w-4 h-4 bg-indigo-400 rounded-[50%] text-black absolute ball">
        </div>

      <main
        ref={scrollRef}
        data-scroll-container
        className={`transition-opacity duration-500 ${
          showFlash ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
        }`}
      >
        <Hero />
        <OurFeatures />
        <OurBrands />
        <WhatPeapleSay />
        <ContactUs />
        <Footer />
      </main>
    </div>
  );
};

export default Home;
