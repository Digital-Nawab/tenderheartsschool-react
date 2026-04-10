import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";

function Features() {
  return (
    <div className="grid lg:grid-cols-2 gap-[50px]">
      <div data-aos="fade-down" className="flex flex-col items-start gap-5 p-5">
        <div className="grid grid-cols-5 gap-2">
          <div className="flex items-center justify-center">
            <div className="bg-[#a51c30] flex justify-center rounded-full p-2">
              <FaGraduationCap size={40} fill="white" />
            </div>
          </div>
          <div className="col-span-4 flex flex-col gap-3">
            {/* <h1 className="text-2xl font-semibold text-[#213153]  font-['lora'] ">Our Vision</h1> */}
            <h1 className="font-['lora'] text-4xl lg:text-5xl text-[#2f2f2f]">
              Our <span className="font-['lora'] text-[#a51c30]">Vision</span>
            </h1>
            <p className="text-md lg:text-lg font-semibold text-gray-900 ">
              Our vision is to be a{" "}
              <span className="text-[#a51c30]">
                leading educational institution
              </span>{" "}
              that fosters a love of learning and encourages students to pursue
              excellence in all aspects of their lives. We aim to nurture future
              leaders who are{" "}
              <span className="text-[#a51c30]">
                compassionate, innovative, and socially responsible.
              </span>
            </p>
          </div>
        </div>
        <div className="border-[1px] border-dashed border-gray-400 w-full" />
        <div className="grid grid-cols-5 gap-2">
          <div className="flex items-center justify-center">
            <div className="bg-[#a51c30] flex justify-center rounded-full p-2">
              <FaPeopleGroup size={40} fill="white" />
            </div>
          </div>
          <div className="col-span-4 flex flex-col gap-3">
            <h1 className="font-['lora'] text-4xl lg:text-5xl text-[#2f2f2f]">
              Our <span className="font-['lora'] text-[#213153]">Mission</span>
            </h1>
            <p className="text-md lg:text-lg font-semibold text-gray-900 ">
              Our mission is to provide an education that inspires academic
              <span className="text-[#a51c30]">
                {" "}
                curiosity, personal growth, and a lifelong love of learning.
              </span>{" "}
              We are dedicated to developing well-rounded individuals who can
              think critically, act ethically, and succeed in a rapidly changing
              world.
            </p>
          </div>
        </div>
      </div>
      <div data-aos="fade-down"
        className=" h-[50vh] lg:h-auto  shadow-xl border bg-cover  flex justify-end items-end  pb-5  "
        style={{
          backgroundImage: "url('assets/images/123.webp')",
        }}
      >
        {/* <div className="bg-white/90 lg:w-1/2 p-4 pr-7 border-r-4 border-red-700 mr-[-20px] shadow-lg ">
          <p className="text-lg  italic font-['lora'] text-gray-700">
            "College is the meeting point where the river of your dreams meets
            the river of your realities."
          </p>
        </div> */}
      </div>
    </div>
  );
}

export default Features;
