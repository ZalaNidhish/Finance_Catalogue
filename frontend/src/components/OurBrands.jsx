import ReacT from "react";
import { HoverExpand_001 } from "@/components/ui/skiper-ui/skiper52";

const OurBrands = () => {
  const images = [
    {
      src: "https://tse1.mm.bing.net/th/id/OIP.sE3mOscPtCmyZluNtvCY9wHaEQ?cb=12ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      alt: "Description 1",
      code: "# 01",
    },
    {
      src: "https://i.pinimg.com/originals/2a/2c/1d/2a2c1d90075390b22e7e6060254dab0d.jpg",
      alt: "Description 2",
      code: "# 02",
    },
    {
      src: "https://tse4.mm.bing.net/th/id/OIP.mEn1lVK_39-aGX5v0h6mAgHaF6?cb=12ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      alt: "Description 1",
      code: "# 03",
    },
    {
      src: "https://logodix.com/logo/2210415.png",
      alt: "Description 1",
      code: "# 04",
    },
    {
      src: "https://comparethebanks.in/images/product/kotak-bank.png",
      alt: "Description 1",
      code: "# 04",
    },
  ];

  return (
    <div className="w-full h-screen flex flex-col gap-16 items-center justify-center relative">
      <h1 className="font-bold text-5xl text-indigo-400">BANKS WE FINANCE</h1>
      <div className="w-full">
        <HoverExpand_001 images={images} />
      </div>
    </div>
  );
};

export default OurBrands;
