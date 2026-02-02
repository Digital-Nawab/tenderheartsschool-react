import React from "react";
import { FaBookReader, FaCheckCircle } from "react-icons/fa";
import { FaPeopleLine } from "react-icons/fa6";
import { GiTeacher } from "react-icons/gi";
import { MdOutlineFeaturedPlayList } from "react-icons/md";
import { RiSurgicalMaskFill } from "react-icons/ri";

function WhyChoose() {
  return (
    <div className="px-3 ">
      <div className="flex flex-col items-center gap-1  mb-12">
        {/* <h3 className="uppercase font-semibold">Why study here</h3> */}
        <h2 className="text-3xl  xl:text-4xl font-['lora'] font-semibold  text-center">
          Why Choose Tender{" "}
          <span className="text-[#a51c30]  font-['lora'] font-semibold">
            Hearts{" "}
          </span>{" "}
          School ?
        </h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="flex items-start bg-[#213153] py-6 rounded-xl shadow-xl p-4  text-white gap-5">
          <div className=" flex items-center">
            <FaBookReader className="text-2xl  mt-1 lg:mt-0 lg:text-3xl text-yellow-600" />
          </div>
          <div className="flex flex-col justify-center items-start gap-3 ">
            <h1 className="text-2xl font-['lora']">Champion School 2024 </h1>
            <h4>
              {" "}
              Ranked as Champion School 2024 in Education by{" "}
              <span className="font-semibold text-yellow-600 text-lg">Dainik Jagran</span>.
            </h4>
          </div>
        </div>
        <div className="flex items-start bg-[#213153] py-6 rounded-xl shadow-xl p-4  text-white gap-5">
          <div className=" flex items-center">
            <GiTeacher className="text-2xl mt-1 lg:mt-0 lg:text-3xl text-yellow-600" />
          </div>
          <div className="flex flex-col justify-center items-start gap-3 ">
            <h1 className="text-2xl font-['lora']">Top School in Lucknow</h1>
            <h4>
              {" "}
              Ranked 6th amongst the Top School in Lucknow by{" "}
              <span className="font-semibold text-yellow-600 text-lg">
                The Times of India
              </span>{" "}
              .
            </h4>
          </div>
        </div>
        <div className="flex items-start bg-[#213153] py-6 rounded-xl shadow-xl p-4  text-white gap-5">
          <div className=" flex items-center">
            <FaCheckCircle className="text-2xl mt-1 lg:mt-0 lg:text-3xl text-yellow-600" />
          </div>
          <div className="flex flex-col justify-center items-start gap-3 ">
            <h1 className="text-2xl font-['lora']">Global Exposure</h1>
            <h4>
              International exchange programs, study tours and field trips.
            </h4>
          </div>
        </div>
        <div className="flex items-start bg-[#213153] py-6 rounded-xl shadow-xl p-4  text-white gap-5">
          <div className=" flex items-center">
            <FaPeopleLine className="text-2xl mt-1 lg:mt-0 lg:text-3xl text-yellow-600" />
          </div>
          <div className="flex flex-col justify-center items-start gap-3 ">
            <h1 className="text-2xl font-['lora']">Outstanding Results</h1>
            <h4>
              100% board pass rate in 2023, with top scores in Mathematics and
              Computer Science.
            </h4>
          </div>
        </div>
        <div className="flex items-start bg-[#213153] py-6 rounded-xl shadow-xl p-4  text-white gap-5">
          <div className=" flex items-center">
            <MdOutlineFeaturedPlayList className="text-2xl mt-1 lg:mt-0 lg:text-3xl text-yellow-600" />
          </div>
          <div className="flex flex-col justify-center items-start gap-3 ">
            <h1 className="text-2xl font-['lora']">
              Comprehensive CBSE Curriculum
            </h1>
            <h4>Science, Commerce, and Humanities streams.</h4>
          </div>
        </div>
        <div className="flex items-start bg-[#213153] py-6 rounded-xl shadow-xl p-4  text-white gap-5">
          <div className=" flex items-center">
            <RiSurgicalMaskFill className="text-2xl mt-1 lg:mt-0 lg:text-3xl text-yellow-600" />
          </div>
          <div className="flex flex-col justify-center items-start gap-3 ">
            <h1 className="text-2xl font-['lora']">Holistic Development</h1>
            <h4>
              Vibrant clubs (Flick and Frills - Movie Club, Tender Quills -
              Journalism Club, Melodia - Music, The Eloquence Club - Theatre)
              and sports programs (cricket, tennis, taekwondo).
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhyChoose;
