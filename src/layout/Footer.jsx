import React from "react";
import { FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { GrInstagram } from "react-icons/gr";
import { IoMdArrowDropright } from "react-icons/io";
import { IoCall, IoMail } from "react-icons/io5";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <div className="text-white ">
      <div className="grid lg:grid-cols-4 gap-7">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-white">
            <img loading="lazy" src="/logo/logo.webp" width={60} alt="" />
            <div className="flex flex-col items-center">
              <h2 className="text-2xl font-bold font-['lora']">
                <span className="text-[#a51c30] font-['lora']">THS</span> Lucknow
              </h2>
              <h3 className="text-[13px]">TENDER HEARTS SCHOOL</h3>
            </div>
          </div>
          <p className="text-start">
            Tender Hearts Group of Schools, Affiliated to CBSE Board, New Delhi
          </p>
          <div className="flex gap-5">
            <NavLink
              to="https://www.facebook.com/THSLucknow"
              target="_blank"
              className="bg-[#a51c30] p-2 rounded"
            >
              <FaFacebookF fill="white" size={20} />
            </NavLink>
            {/* <NavLink to="" className="bg-[#a51c30] p-2 rounded">
              <FaYoutube fill="white" size={20} />
            </NavLink> */}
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
        <div className="px-7">
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <NavLink to="/about">
                <h2 className="flex items-center gap-1">
                  <IoMdArrowDropright /> About Us
                </h2>
              </NavLink>
              <NavLink to="/admission">
                <h2 className="flex items-center gap-1">
                  <IoMdArrowDropright /> Admission
                </h2>
              </NavLink>

              <NavLink to="/gallery">
                <h2 className="flex items-center gap-1">
                  <IoMdArrowDropright /> Photo Gallery
                </h2>
              </NavLink>

              <NavLink to="/career">
                <h2 className="flex items-center gap-1">
                  <IoMdArrowDropright /> Career
                </h2>
              </NavLink>
              <NavLink to="/contact">
                <h2 className="flex items-center gap-1">
                  <IoMdArrowDropright /> Contact Us
                </h2>
              </NavLink>
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-semibold">Our Branches</h3>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-1 text-xl">
                  <IoMdArrowDropright />
                </div>
                <div className="col-span-11">
                  <h2 className="font-light text-sm">
                    <span className="text-[15px] font-semibold">
                      Kursi Road:
                    </span>{" "}
                    GS-160, Adharkhera, Kursi Road, Lucknow
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-1 text-xl">
                  <IoMdArrowDropright />
                </div>
                <div className="col-span-11">
                  <h2 className="font-light text-sm">
                    <span className="text-[15px] font-semibold">
                      Jankipuram:
                    </span>{" "}
                    B2/72, Sector F, Lucknow
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-1 text-xl">
                  <IoMdArrowDropright />
                </div>
                <div className="col-span-11">
                  <h2 className="font-light text-sm">
                    <span className="text-[15px] font-semibold">
                      Mahanagar (Senior):
                    </span>{" "}
                    B-937, Mahanagar, Lucknow
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-1 text-xl">
                  <IoMdArrowDropright />
                </div>
                <div className="col-span-11">
                  <h2 className="font-light text-sm">
                    <span className="text-[15px] font-semibold">
                      Mahanagar (Junior):
                    </span>{" "}
                    B-138, Mahanagar, Lucknow
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-7">
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-semibold">Get In Touch</h3>
            <div className="flex flex-col gap-2">
              <h2 className="flex items-center gap-3">
                <IoCall /> 0522-4115405, <br /> +91-7880438761
              </h2>
              <h2 className="flex items-center gap-3">
                <IoMail /> presidenthslko@gmail.com
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
