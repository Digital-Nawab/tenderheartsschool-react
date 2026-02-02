import React from "react";
import Bullet from "../../utils/Bullet";
import Button from "../../utils/Button";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { NavLink } from "react-router-dom";

function Steps() {
  return (
    <div>
      <div className="grid grid-cols-7 gap-10">
        <div className="lg:col-span-2 col-span-7">
          <div className="flex flex-col gap-5">
            <div className="border-2 border-dashed border-gray-400  p-7 flex flex-col gap-4">
              <h1 className="text-2xl font-['lora'] font-[500] ">
                Things To Know First
              </h1>
              <p className="text-sm  text-gray-700 text-left">
                Our admissions process is designed to ensure a smooth transition
                into our school community, and we offer ample support for both
                students and parents.
              </p>
              <div className="flex flex-col gap-1">
                <Bullet
                  bullet="Safe and secure campus
"
                />
                <Bullet
                  bullet="Experienced and qualified faculty
"
                />
                <Bullet
                  bullet="Balanced focus on academics and extracurriculars 
"
                />
                <Bullet
                  bullet="Opportunities for student leadership
"
                />
              </div>
              <div className="flex justify-center">
                <Button to="/admission" title="Admission Now" />
              </div>
            </div>
            <div className="bg-[#213153] p-7 text-white flex flex-col gap-5 items-start ">
              <h2 className="text-xl font-['lora']">
                Where to submit necessary documents?
              </h2>
              <p className="text-sm font-light text-gray-200">
                Kindly visit the nearest branch of Tender Hearts School and
                direct your inquiries to the reception desk.
              </p>
              <NavLink to="/contact">
                <div className="flex items-center justify-start gap-x-1">
                  <button className="text-xl text-yellow-400  ">
                    Contact Us
                  </button>
                  <MdOutlineArrowRightAlt size={30} fill="#f9e957" />
                </div>
              </NavLink>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 col-span-7">
          <div className="mb-3">
            <h1 className="text-4xl font-[500] font-['lora']">
              The Application Process
            </h1>
          </div>
          <div className="w-full border-[1px]" />
          <div className=" grid grid-cols-9 gap-4 p-5">
            <div className=" flex justify-center items-start ">
              <div className="bg-gray-200 flex justify-center items-center px-4 lg:px-6 py-1">
                <h2 className="text-4xl lg:text-5xl text-[#a51c30] font-bold font-['lora']">
                  1
                </h2>
              </div>
            </div>
            <div className="col-span-8 flex flex-col gap-1">
              <h3 className="text-2xl font-['lora'] font-[500]">
                {" "}
                Complete Application Form
              </h3>
              <p className="text-md text-gray-700">
                Start by filling out the application form available on our
                website. Ensure all fields are accurately completed, including
                personal details, academic history, and additional information.
                Submitting the form is the first step toward joining our vibrant
                learning community.
              </p>
            </div>
          </div>
          <div className=" grid grid-cols-9 gap-4 p-5">
            <div className=" flex justify-center items-start ">
              <div className="bg-gray-200 flex justify-center items-center px-4 lg:px-6 py-1">
                <h2 className="text-4xl lg:text-5xl text-[#a51c30] font-bold font-['lora']">
                  2
                </h2>
              </div>
            </div>
            <div className="col-span-8 flex flex-col gap-1">
              <h3 className="text-2xl font-['lora'] font-[500]">
                {" "}
                Qualify Admission Test
              </h3>
              <p className="text-md text-gray-700">
                Once your application is submitted, your child will be required
                to sit for our admission test. This assessment is designed to
                gauge their academic readiness and potential. It helps us ensure
                that our school is the right fit for their learning journey.
              </p>
            </div>
          </div>
          <div className=" grid grid-cols-9 gap-4 p-5">
            <div className=" flex justify-center items-start ">
              <div className="bg-gray-200 flex justify-center items-center px-4 lg:px-6 py-1">
                <h2 className="text-4xl lg:text-5xl text-[#a51c30] font-bold font-['lora']">
                  3
                </h2>
              </div>
            </div>
            <div className="col-span-8 flex flex-col gap-1">
              <h3 className="text-2xl font-['lora'] font-[500]">
                {" "}
                Document Verification of Child
              </h3>
              <p className="text-md text-gray-700">
                After successfully qualifying for the admission test, we will
                proceed with verifying important documents such as birth
                certificates, previous school records, and other relevant
                paperwork. This step is crucial to ensure the authenticity of
                the applicant's information.
              </p>
            </div>
          </div>
          <div className=" grid grid-cols-9 gap-4 p-5">
            <div className=" flex justify-center items-start ">
              <div className="bg-gray-200 flex justify-center items-center px-4 lg:px-6 py-1">
                <h2 className="text-4xl lg:text-5xl text-[#a51c30] font-bold font-['lora']">
                  4
                </h2>
              </div>
            </div>
            <div className="col-span-8 flex flex-col gap-1">
              <h3 className="text-2xl font-['lora'] font-[500]">
                {" "}
                Payment of Fees
              </h3>
              <p className="text-md text-gray-700">
                Upon completion of the document verification process, the final
                step is to secure your child's seat by paying the required fees.
                Our fee structure is transparent, and we offer multiple payment
                options to facilitate a smooth process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Steps;
