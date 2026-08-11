import React, { useEffect, useState } from "react";
import ImgOne from "../assets/Broadway1.png";
import ImgTwo from "../assets/Broadway2.png";
import ImgThree from "../assets/Broadway3.png";

function HeroImage() {
  const Images = [ImgOne, ImgTwo, ImgThree];
  const [start, setStart] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStart((pre) => (pre + 1) % Images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (

<section className="w-full">
  <div className="
    w-[94%]
    sm:w-[96%]
    lg:w-full
    mx-auto
    overflow-hidden
    rounded-3xl
  ">
    <img
      src={Images[start]}
      alt=""
      className="
        w-full
        h-[150px]
        sm:h-[220px]
        md:h-[300px]
        lg:h-[360px]
        object-cover
        block
      "
    />
  </div>
</section>
  );
}

export default HeroImage;