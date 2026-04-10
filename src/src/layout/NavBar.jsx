import React from "react";
import PCnav from "../components/navbar/PCnav";
import MobNav from "../components/navbar/MobNav";
import { AiOutlineMail } from "react-icons/ai";
import { NavLink } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { BiSolidPhoneCall } from "react-icons/bi";

function NavBar() {
  return (
    <div className="sticky top-0 z-50 bg-white shadow">
      <div className="h-full relative z-50 ">
        <div className="flex justify-center">
          <div className="container">
            <div className="py-2 flex items-center gap-2 justify-between px-2">
              <div className=" flex gap-2 items-center">
                <NavLink to="/" className="flex items-center gap-3">
                  <img loading="lazy" src="/logo/logo.webp" width={60} alt="" />
                  <div className="flex flex-col items-center">
                    <h2 className="text-3xl font-bold">
                      <span className="text-[#a51c30] font-['lora']">THS</span>{" "}
                      Lucknow
                    </h2>
                    <h3 className="text-[15px] font-semibold">
                      TENDER HEARTS SCHOOL
                    </h3>
                  </div>
                </NavLink>
                <div className="lg:block hidden">
                  <img loading="lazy" src="/assets/images/S.png" width={60} alt="" />
                </div>
              </div>
              <div className="flex lg:hidden  ">
                {/* <NavLink
                  to="mailto:presidenthslko@gmail.com"
                  target="_blank"
                  className="bg-[#a51c30] p-2 text-xl text-white font-bold rounded"
                >
                  <AiOutlineMail size={20} />
                </NavLink> */}
                <MobNav />
              </div>
              <div className="hidden lg:flex flex-col items-end gap-1">
                <div className="hidden lg:flex items-center  bg-[#a51c30] text-white px-2 rounded-xl">
                  <h2 className="uppercase text-sm font-semibold">
                    ranked{" "}
                    <span className="text-lg normal-case font-extrabold">
                      {" "}
                      6th TOP
                    </span>{" "}
                    school of lucknow
                  </h2>
                  <h4 className="text-xs capitalize font-semibold">
                    - ( times of india )
                  </h4>
                </div>
                <ul className=" lg:flex hidden  gap-2">
                  <li className="bg-[#213153] p-1 mt-2 flex justify-center items-center">
                    <a
                      href="tel:+918176063900 "
                      className=" text-xl text-white "
                    >
                      <BiSolidPhoneCall className="" />
                    </a>
                  </li>
                  <li className="bg-green-900 p-1 mt-2 flex justify-center items-center">
                    <a
                      href="https://wa.me/+917054070999 "
                      className=" text-xl text-white "
                    >
                      <RiWhatsappFill className="" />
                    </a>
                  </li>
                  <li className="bg-[#213153] p-1 mt-2 flex justify-center items-center">
                    <a
                      href="https://www.facebook.com/THSLucknow "
                      className=" text-xl text-white "
                    >
                      <FaFacebook className="" />
                    </a>
                  </li>
                  <li className="bg-pink-900 p-1 mt-2 flex justify-center items-center">
                    <a
                      href="https://www.instagram.com/thslucknow/ "
                      className=" text-xl text-white "
                    >
                      <FaInstagram className="" />
                    </a>
                  </li>
                  <li className="bg-pink-900 p-1 mt-2 flex justify-center items-center">
                    <a
                      href="mailto:presidenthslko@gmail.com"
                      className=" hidden lg:flex  items-center justify-between gap-6"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-[#a51c30] p-1 text-white font-bold rounded">
                          <AiOutlineMail />
                        </div>
                      </div>
                    </a>
                  </li>
                </ul>
                {/* <a
                  href="mailto:presidenthslko@gmail.com"
                  className=" hidden lg:flex  items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-[#a51c30] p-1 text-white font-bold rounded">
                      <AiOutlineMail />
                    </div>
                    <h2 className="text-sm font-bold underline">
                      presidenthslko@gmail.com
                    </h2>
                  </div>
                </a> */}
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:block h-full !sticky top-0 z-20">
          <PCnav />
        </div>
        {/* <div className="lg:hidden block h-full !sticky top-0 z-20 border-t-2 p-1 border-gray-400">
          <div className="flex justify-between items-center ">
            
            <div className="flex">
              <NavLink to="/admission">
                <button
                  className="font-sans flex  text-sm justify-center gap-2 items-center mx-auto shadow-xl  text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-3 py-2 overflow-hidden border-2  group"
                  type="submit"
                >
                  <div className="flex items-center justify-center ">
                    <div className="relative">
                      
                      <div className="absolute inset-0 bg-white rounded-full opacity-75 animate-pulse-circle"></div>
                      
                      <div className="relative w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                  Apply Now
                </button>
              </NavLink>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default NavBar;
