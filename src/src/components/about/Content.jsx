import React from "react";
import Button from "../../utils/Button";

function Content() {
  return (
    <div>
      <div>
        <div className="lg:my-[100px] my-[50px]">
          <div className="grid lg:grid-cols-2 gap-[40px]">
            <div data-aos="fade-down" className="homeAbout_img relative shadow">
              <img loading="lazy" src="/assets/images/111.webp" alt="image not found" />
            </div>
            <div data-aos="fade-down" className="flex flex-col items-start justify-center ">
              <h1 className="font-['lora'] text-white bg-red-700 px-2 uppercase font-semibold">
                About Campus
              </h1>
              <h1 className="font-['lora'] font-semibold text-2xl mb-3 lg:text-4xl text-[#2f2f2f]">
                Welcome to <span className="font-['lora'] text-[#a51c30]">THS</span>
              </h1>
              <h3 className="text-md font-semibold lg:text-lg text-gray-900">
                Our school campus is designed to foster both academic excellence
                and personal development. <span className="text-[#a51c30] font-bold">State-of-the-art </span>  classrooms,
                fully-equipped labs, and modern sports facilities ensure a
                well-rounded education.
              </h3>
              <br />
              <h4 className="text-md lg:text-lg font-semibold text-gray-900">
                Our campus also includes dedicated spaces for extracurricular
                activities, arts, and technology integration, helping students
                to explore and enhance their skills. Safety and hygiene are
                prioritized with <span className="text-[#a51c30] font-bold">24 x 7 </span> security and well-maintained
                infrastructure. We aim to create a nurturing and stimulating
                environment where every student can thrive.
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Content;
