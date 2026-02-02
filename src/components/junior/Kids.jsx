import React from "react";

function Kids() {
  return (
    <div
      className="flex justify-center py-12  lg:py-[80px] bg-cover"
      style={{
        backgroundImage: "url('assets/images/bgred.webp')",
      }}
    >
      <div className="container  lg:px-[100px]">
        <div className="flex flex-col justify-center items-center mb-12 gap-4">
          {/* <p className="uppercase text-white bg-red-700 px-2 text-lg font-['lora'] font-semibold ">
            Our Branches
          </p> */}
          <h3 className="text-3xl text-[#213153] lg:text-5xl lg:text-left text-center font-['lora'] font-semibold">
            Sports for Adventures and Joy
          </h3>
        </div>
        <div className="grid px-3 lg:grid-cols-3 gap-5 lg:gap-8 ">
          <div className="relative  overflow-hidden rounded-lg group">
            <img loading="lazy"
              src="/assets/images/kid/1.webp"
              alt="Gallery Image"
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white text-lg font-semibold text-center px-4">
                Carrom
              </p>
            </div>
          </div>
          <div className="relative  overflow-hidden rounded-lg group">
            <img loading="lazy"
              src="/assets/images/kid/4.webp"
              alt="Gallery Image"
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white text-lg font-semibold text-center px-4">
                Chess
              </p>
            </div>
          </div>
          <div className="relative  overflow-hidden rounded-lg group">
            <img loading="lazy"
              src="/assets/images/kid/2.webp"
              alt="Gallery Image"
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white text-lg font-semibold text-center px-4">
                Swings
              </p>
            </div>
          </div>
          <div className="relative  overflow-hidden rounded-lg group">
            <img loading="lazy"
              src="/assets/images/kid/3.webp"
              alt="Gallery Image"
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white text-lg font-semibold text-center px-4">
                Cricket
              </p>
            </div>
          </div>
          <div className="relative  overflow-hidden rounded-lg group">
            <img loading="lazy"
              src="/assets/images/kid/5.webp"
              alt="Gallery Image"
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white text-lg font-semibold text-center px-4">
                Football
              </p>
            </div>
          </div>
          <div className="relative  overflow-hidden rounded-lg group">
            <img loading="lazy"
              src="/assets/images/kid/6.webp"
              alt="Gallery Image"
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white text-lg font-semibold text-center px-4">
                Free-Play
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Kids;
