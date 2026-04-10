import React from "react";
import { FaRegArrowAltCircleRight } from "react-icons/fa";

function Banner({
  title = "Page Name",
  subtext,
  breadcrum,
  img = "/assets/images/001.webp",
  mob = "/assets/images/001.webp",
}) {
  return (
    <>
      <div className="lg:block hidden">
        <section
          data-aos="zoom-in"
          data-aos-duration="800"
          className=" h-[50vh] lg:h-[50vh]  bg-center bg-no-repeat bg-cover  object-cover"
          style={{
            backgroundImage: `url('${img}')`,
          }}
        >
          <div className="flex w-full h-full justify-center items-center">
            <div className=" container mx-[50px] lg:mx-auto"></div>
          </div>
        </section>
      </div>
      <div className="block lg:hidden">
        <section
          data-aos="zoom-in"
          data-aos-duration="800"
          className=" h-[50vh] lg:h-[50vh]  bg-center bg-no-repeat bg-cover  object-cover"
          style={{
            backgroundImage: `url('${mob}')`,
          }}
        >
          <div className="flex w-full h-full justify-center items-center">
            <div className=" container mx-[50px] lg:mx-auto"></div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Banner;
