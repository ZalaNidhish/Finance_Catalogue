import React from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Hero = () => {
  useGSAP(() => {
    gsap.from("#title h1 span", {
      scale: 0,
      opacity: 0,
      delay: 2,
      stagger: 0.1,
    });
    gsap.from("#discr", {
      opacity: 0,
      delay: 4,
    });
  });

  return (
    <div className="w-full h-screen bg-white flex flex-col justify-center items-center gap-16">
      <div
        className="text-indigo-400 text-5xl font-bold leading-10 w-fit"
        id="title"
      >
        <h1 className="mr-10 ">
          <span className="stroketext">
            <span>Y</span>
            <span>o</span>
            <span>u</span>
            <span>r</span>
          </span>
          <span> </span>
          <span>R</span>
          <span>i</span>
          <span>d</span>
          <span>e</span>
          <span>!</span>
          <span> </span>
        </h1>

        <h1 className="ml-30">
          <span className="stroketext">
            <span>Y</span>
            <span>o</span>
            <span>u</span>
            <span>r</span>
          </span>
          <span> </span>
          <span>R</span>
          <span>u</span>
          <span>l</span>
          <span>e</span>
          <span>s</span>
          <span>!</span>
        </h1>
      </div>
      <div>
        <h3 className="font-semibold text-1xl italic" id="discr">
          Easy finance, low EMIs, and fast approvals — all in one place.
        </h3>
      </div>
    </div>
  );
};

export default Hero;
