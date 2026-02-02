import React from "react";
import { FaFacebookF, FaYoutube } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { ImLocation2 } from "react-icons/im";
import { IoLocationOutline, IoMail } from "react-icons/io5";
import Button from "../../utils/Button";
import { NavLink } from "react-router-dom";
import MyForm from "../../utils/Form";

function ContactDetail() {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 lg:gap-12">
        <div data-aos="fade-down" className="col-span-3">
          <div className="flex flex-col gap-2">
            <div className="border-b-4 border-[#a51c30] pb-3">
              <h1 className=" font-['lora'] text-2xl font-bold lg:text-4xl text-[#2f2f2f]">
                Get in{" "}
                <span className=" font-['lora'] text-[#213153]">Touch</span>
              </h1>
            </div>

            <p className="text-md lg:text-xl">
              Have questions? Reach out to us for information or visit our
              campus to experience Tender Hearts School.
            </p>
            <div className="grid lg:grid-cols-2 gap-3 mt-5 ">
              <div className="flex gap-5 items-start">
                <div>
                  <IoLocationOutline
                    className="text-[#a51c30]"
                    fill="#b71c1c"
                    size={30}
                  />
                </div>
                <div>
                  <h2 className="font-semibold text-xl text-[#a51c30] font-['lora'] ">
                    Mahanagar (Junior) Branch
                  </h2>
                  <p className="text-gray-700">
                    B-138, Mahanagar, <br /> Lucknow
                  </p>
                </div>
              </div>
              <div className="flex gap-5 items-start">
                <div>
                  <IoLocationOutline
                    className="text-[#a51c30]"
                    fill="#b71c1c"
                    size={30}
                  />
                </div>
                <div>
                  <h2 className="font-semibold text-xl text-[#a51c30] font-['lora'] ">
                    Mahanagar (Senior) Branch
                  </h2>
                  <p className="text-gray-700">
                    B-937, Mahanagar, <br /> Lucknow
                  </p>
                </div>
              </div>
              <div className="flex gap-5 items-start">
                <div>
                  <IoLocationOutline
                    className="text-[#a51c30]"
                    fill="#b71c1c"
                    size={30}
                  />
                </div>
                <div>
                  <h2 className="font-semibold text-xl text-[#a51c30] font-['lora'] ">
                    Jankipuram Branch
                  </h2>
                  <p className="text-gray-700">
                    B2/72, Sector F, <br /> Lucknow
                  </p>
                </div>
              </div>
              <div className="flex gap-5 items-start">
                <div>
                  <IoLocationOutline
                    className="text-[#a51c30]"
                    fill="#b71c1c"
                    size={30}
                  />
                </div>
                <div>
                  <h2 className="font-semibold text-xl text-[#a51c30] font-['lora'] ">
                    {" "}
                    THS International
                  </h2>
                  <p className="text-gray-700">
                    GS-160, Adharkhera, Kursi Road, <br /> Lucknow
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full border-[1px] border-gray-400 my-12"></div>
          <div>
            <div className="flex lg:flex-row flex-col items-center gap-5">
              <h1 className="font-['lora'] text-2xl  ">Our Social Media </h1>
              <div className="flex gap-5">
                <NavLink
                  to="https://www.facebook.com/THSLucknow"
                  target="_blank"
                  className="bg-[#a51c30] p-2 rounded"
                >
                  <FaFacebookF fill="white" size={20} />
                </NavLink>

                <NavLink
                  to="https://www.instagram.com/thslucknow/"
                  target="_blank"
                  className="bg-[#a51c30] p-2 rounded"
                >
                  <GrInstagram fill="white" size={20} />
                </NavLink>
                <NavLink
                  to="mailto:presidenthslko@gmail.com"
                  className="bg-[#a51c30] p-2 rounded"
                >
                  <IoMail fill="white" size={20} />
                </NavLink>
              </div>
            </div>
          </div>
        </div>
        <div data-aos="fade-down" className="lg:col-span-2 lg:mt-5 mt-5">
          <div className="bg-white lg:p-0 p-4 flex flex-col gap-3">
            <h1 className="font-['lora'] font-semibold text-2xl lg:text-4xl text-[#2f2f2f]">
              Send Us{" "}
              <span className="font-['lora'] font-semibold text-[#a51c30]">
                Message
              </span>
            </h1>
            <p className="lg:text-xl">
              Fill out the form, and we'll get back to you shortly!
            </p>
            <div>
              <MyForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactDetail;
