import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import nextbtn from "../assets/next.png"
import img from "../assets/employee.avif";

const WhatPeapleSay = () => {
  const swiperRef = useRef(null);

  const exclusiveOffers = [
    {
      img: img,
      name: "Rahul Mehta",
      text: "The whole process was so smooth and transparent. I got my car loan approved within 24 hours! The team explained everything clearly and helped me choose the best plan for my budget.",
    },
    {
      img: img,
      name: "Priya Sharma",
      text: "I was nervous about applying for a car loan, but their support team guided me step by step. The interest rates were fair, and I finally bought my dream car without any stress.",
    },
    {
      img: img,
      name: "Archana Patel",
      text: "Excellent service! Quick approval, minimal paperwork, and very polite staff. I’ve already recommended this site to my friends who are planning to buy a car.",
    },
  ];

  return (
    <div className="w-full h-screen bg-white flex flex-col items-center justify-center p-4 mt-16">
      <h1 className="font-bold text-5xl text-indigo-400">
        WHAT PEOPLE SAY ABOUT US
      </h1>

      <div className="h-[80%] w-[60%] flex items-center justify-center">
        <button
          onClick={() => swiperRef.current.slidePrev()}
          className="transition-all cursor-pointer duration-300 justify-end flex items-center hover:justify-start w-15 rounded-3xl"
        >
          <img src={nextbtn} alt="" className="w-12 h-12 object-cover rotate-180"/>
        </button>
        <div className="swiper h-5/7 w-[40vw] rounded-4xl relative shadow-lg">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            pagination={{ clickable: true, el: ".custom-Bullets" }}
            modules={[Navigation, Pagination, Autoplay]}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            className="h-full w-full flex items-center justify-center"
          >
            {exclusiveOffers.map((offer, index) => (
              <SwiperSlide key={index} className="w-full h-full">
                <div className="flex items-center justify-center w-full h-full">
                  <div className="w-[50%] h-full p-8 gap-8 flex items-center justify-center flex-col">
                    <h1 className="text-2xl font-bold">{offer.name}</h1>
                    <h3 className="text-[14px] font-semibold italic ">
                      {offer.text}
                    </h3>
                  </div>
                  <div className="w-[50%] h-full p-8">
                    <img
                      src={offer.img}
                      className="h-full w-full object-contain rounded-3xl object-center"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <button
          onClick={() => swiperRef.current.slideNext()}
          className="transition-all cursor-pointer duration-300 justify-start flex items-center hover:justify-end w-15 rounded-3xl"
        >
          <img src={nextbtn} alt="" className="w-12 h-12 object-cover"/>
        </button>
      </div>
    </div>
  );
};

export default WhatPeapleSay;
