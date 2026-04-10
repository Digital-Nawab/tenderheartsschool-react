import React from "react";
import { BsBuildingsFill } from "react-icons/bs";
import { FaBookReader } from "react-icons/fa";
import { SiBookstack } from "react-icons/si";

function Feature() {
  return (
    <div data-aos="fade-down" className="lg:my-[50px] my-[50px]">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="bg-[#213153] transition-all text-white  border-b-8 border-red-900 shadow-xl p-8 flex justify-center flex-col items-center gap-4 rounded-2xl">
          <div className="bg-red-700 text-white p-4 text-4xl rounded-full ">
            <FaBookReader />
          </div>
          <h1 className="text-xl font-['lora'] font-semibold text-center">
            Learners at THS
          </h1>
          <p className="text-center text-md">
            We provide an environment that nurtures all the aspects of student
            learning. This inspires our student to excel, both in academics and
            extracurricular activities, we ensure they're 'Ready for the World’
          </p>
        </div>
        <div className="bg-red-900 shadow-xl transition-all text-white scale-110 border-b-8 border-[#213153] p-8 flex justify-center flex-col items-center gap-4 rounded-2xl">
          <div className="bg-[#213153] text-white p-4 text-4xl rounded-full ">
            <BsBuildingsFill />
          </div>
          <h1 className="text-xl font-['lora'] font-semibold text-center">
            Happy Classrooms, Happy Learning!
          </h1>
          <p className="text-center text-md">
            We create a joyful, loving environment where happiness fuels a
            lifelong love for learning. Here, every child feels valued,
            supported, and inspired to thrive.
          </p>
        </div>
        <div className="bg-[#213153] transition-all text-white  border-b-8 border-red-900 shadow-xl p-8 flex justify-center flex-col items-center gap-4 rounded-2xl">
          <div className="bg-red-700 text-white p-4 text-4xl rounded-full ">
            <SiBookstack />
          </div>
          <h1 className="text-xl font-['lora'] font-semibold text-center">
            Flexible Learning Environment
          </h1>
          <p className="text-center text-md">
            Our adaptable classrooms support diverse learning styles, offering
            personalized attention, small-group sessions, and collaborative
            activities. This flexible approach ensures an engaging and effective
            learning journey for every child.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Feature;
