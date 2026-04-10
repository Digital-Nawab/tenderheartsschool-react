import React from "react";
import PCnav from "../components/navbar/PCnav";
import MobNav from "../components/navbar/MobNav";
import { AiOutlineMail } from "react-icons/ai";
import { NavLink } from "react-router-dom";
import BranchPC from "./BranchPC";
import BranchMob from "./BranchMob";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";

function BranchNavbar({ data }) {
  console.log(data);
  return (
    <div className="!sticky top-0 z-50 bg-white shadow">
      <div className="h-full relative z-50 ">
        <div className="flex justify-center">
          <div className="max-w-7xl xl:container">
            <div className="py-2 flex items-center flex-row  justify-between">
              <div className=" flex gap-2 items-center">
                <NavLink to="/" className="flex items-center gap-3">
                  <img loading="lazy" src="/logo/logo.webp" width={60} alt="" />
                  <div className="flex flex-col items-center">
                    <h2 className="text-2xl font-bold">
                      <span className="text-[#a51c30] font-['lora']">THS</span>{" "}
                      Lucknow
                    </h2>
                    <h3 className="text-[13px]">TENDER HEARTS SCHOOL</h3>
                  </div>
                </NavLink>
                <div>
                  <img loading="lazy" src="/assets/images/S.png" width={60} alt="" />
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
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
              </div>
              <div className="block lg:hidden">
                <BranchMob dataM={data} />
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:block h-full !sticky top-0 z-20">
          <BranchPC dataP={data} />
        </div>
      </div>
    </div>
  );
}

export default BranchNavbar;
