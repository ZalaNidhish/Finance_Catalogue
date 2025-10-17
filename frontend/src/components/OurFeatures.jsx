import React from "react";
import FlipLink from "@/components/ui/skiper-ui/text-effect-flipper";


const OurFeatures = () => {
  return (
    <div className="h-screen w-[90%] m-auto bg-white flex px-8 items-center justify-evenly flex-col">
      <h1 className="w-full flex items-center justify-center text-5xl text-indigo-400 font-bold mb-4">
        OUR FEATURES
      </h1>

      <div className="w-full flex items-center justify-center flex-col px-10 text-neutral-600">

        <div className="w-full border-t-2 border-neutral-400 cursor-pointer py-8 hover:text-indigo-400 transition-all duration-300">
          <FlipLink href="/">EMI&nbsp;CALCULATOR</FlipLink>
        </div>
        <div className="w-full border-t-2 border-neutral-400 cursor-pointer py-8 hover:text-indigo-400 transition-all duration-300">
          <FlipLink href="/">EASY&nbsp;APPROVALS</FlipLink>
        </div>
        <div className="w-full border-t-2 border-neutral-400 cursor-pointer py-8 hover:text-indigo-400 transition-all duration-300 border-b-2">
          <FlipLink href="/">LOW&nbsp;INTERESTS</FlipLink>  
        </div>
      </div>
    </div>
  );
};

export default OurFeatures;
