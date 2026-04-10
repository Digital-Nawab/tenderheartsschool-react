import React from "react";

function Journey() {
  return (
    <div>
      <div className=" lg:p-0 p-2  mb-[20px]  lg:mb-[50px]">
        <div
          data-aos="fade-down"
          className="flex flex-col justify-center items-center mb-6 lg:mb-12 gap-4"
        >
          {/* <p className="uppercase text-white bg-red-700 px-2 text-lg font-['lora'] font-semibold ">
            Our Branches
          </p> */}

          <h1 className="font-['lora'] text-2xl lg:text-5xl font-semibold text-[#2f2f2f]">
            Journey at <span className="font-['lora'] text-[#a51c30]">THS</span>
          </h1>
        </div>

        <div
          data-aos="fade-down"
          className="grid grid-cols-2 lg:grid-cols-5 gap-4 !text-white"
        >
          <div className="rounded-2xl overflow-hidden shadow-md shadow-gray-400 flex flex-col items-start justify-between">
            <div className="flex flex-col items-start gap-1 bg-[#a51c30] p-3 w-full h-full">
              <h1 className="text-md lg:text-xl font-bold ">Early Years:</h1>
              <p className="text-xs lg:text-sm font-light">
                Toddlers, Montessori, Nursery, Kindergarten
              </p>
            </div>
            <div>
              <img loading="lazy" src="/assets/images/journey/1.webp" alt="" />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md shadow-gray-400 flex flex-col items-start justify-between">
            <div className="flex flex-col items-start gap-1 bg-[#213153] p-3 w-full h-full">
              <h1 className="text-md lg:text-xl text-white font-bold ">
                Primary Years:
              </h1>
              <p className="text-xs lg:text-sm text-white font-light">
                Grade I-V
              </p>
            </div>
            <div>
              <img loading="lazy" src="/assets/images/journey/2.webp" alt="" />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md shadow-gray-400 flex flex-col items-start justify-between">
            <div className="flex flex-col items-start gap-1 bg-[#a51c30] p-3 w-full h-full">
              <h1 className="text-md lg:text-xl font-bold ">Middle School:</h1>
              <p className="text-xs lg:text-sm font-light">Grade VI-VIII</p>
            </div>
            <div>
              <img loading="lazy" src="/assets/images/journey/3.webp" alt="" />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md  shadow-gray-400 flex flex-col items-start justify-between">
            <div className="flex text-white flex-col items-start gap-1 bg-[#213153] p-3 w-full h-full">
              <h1 className="text-md lg:text-xl font-bold ">Senior School:</h1>
              <p className="text-xs lg:text-sm font-light">Grade IX and X</p>
            </div>
            <div>
              <img loading="lazy" src="/assets/images/journey/5.webp" alt="" />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md shadow-gray-400 flex flex-col items-start justify-between">
            <div className="flex flex-col items-start gap-1 bg-[#a51c30] p-3 w-full h-full">
              <h1 className="text-md lg:text-xl font-bold ">Senior School:</h1>
              <p className="text-xs lg:text-sm font-light">Grade XI and XII</p>
            </div>
            <div>
              <img loading="lazy" src="/assets/images/journey/4.webp" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Journey;
