import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Button,
} from "@material-tailwind/react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import Popup from "../../utils/Tour";
function HomeAbout() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const img = new Image();
    img.src = "/assets/images/homeAbout.webp";
    img.onload = () => setIsLoading(false);
  }, []);

  return (
    <div>
      <div className="lg:block hidden lg:my-[50px] my-[50px] lg:px-0">
        <div className="grid lg:grid-cols-2 gap-[40px]">
          <div data-aos="fade-down" className="homeAbout_img relative shadow">
            {isLoading ? (
              <div className="w-full h-[300px] bg-gray-200 animate-pulse"></div>
            ) : (
              <img
                loading="lazy"
                src="/assets/images/homeAbout.webp"
                alt="image not found"
              />
            )}
          </div>
          <div
            data-aos="fade-down"
            className="flex flex-col items-start justify-center"
          >
            {isLoading ? (
              <div className="space-y-3 w-full">
                <div className="w-32 h-6 bg-gray-200 animate-pulse"></div>
                <div className="w-64 h-8 bg-gray-200 animate-pulse"></div>
                <div className="w-full h-4 bg-gray-200 animate-pulse"></div>
                <div className="w-full h-4 bg-gray-200 animate-pulse"></div>
                <div className="w-40 h-10 bg-gray-200 animate-pulse mt-3"></div>
              </div>
            ) : (
              <>
                <h1 className="font-['lora'] text-sm text-white bg-red-700 px-2 mb-3 uppercase font-semibold">
                  About Campus
                </h1>
                <h1 className="text-2xl font-bold lg:font-semibold mb-3 capitalize lg:text-4xl text-[#2f2f2f]">
                  Welcome to{" "}
                  <span className="caela text-[#a51c30]">THS LUCKNOW</span>
                </h1>
                <h3 className="text-md font-semibold lg:text-lg text-gray-900">
                  Our school campus is designed to foster both academic
                  excellence and personal development.
                  <span className="text-[#a51c30] font-bold">
                    {" "}
                    State-of-the-art{" "}
                  </span>
                  classrooms, fully-equipped labs, and modern sports facilities
                  ensure a well-rounded education.
                </h3>
                <br />
                <h4 className="text-md lg:text-md font-semibold text-gray-800">
                  Our campus also includes dedicated spaces for extracurricular
                  activities, arts, and technology integration, helping students
                  to explore and enhance their skills. Safety and hygiene are
                  prioritized with{" "}
                  <span className="text-[#a51c30] font-bold">24 x 7 </span>{" "}
                  security and well-maintained infrastructure. We aim to create
                  a nurturing and stimulating environment where every student
                  can thrive.
                </h4>
                <div className={"mt-3"}>
                  {/* <Menu allowHover={true}>
                    <MenuHandler>
                      <button
                        className="font-sans flex text-md justify-center gap-2 items-center mx-auto shadow-xl text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-5 py-2 overflow-hidden border-2 group"
                        type="submit"
                      >
                        Book A School Tour
                      </button>
                    </MenuHandler>
                    <MenuList className="bg-[#213153] flex flex-col gap-3 p-3 rounded-lg shadow-lg">
                      <a
                        href="https://calendly.com/tenderheartskrd/30min"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS International (Kursi Road)
                      </a>
                      <a
                        href="https://calendly.com/tenderheartsjr/30min?preview_source=et_card&month=2025-03"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS Mahanagar Junior
                      </a>
                      <a
                        href="https://calendly.com/tenderheartssr/30min?month=2025-03&date=2025-03-21"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS Mahanagar Senior
                      </a>
                      <a
                        href="https://calendly.com/thsjkp/30min"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS Jankipuram
                      </a>
                    </MenuList>
                  </Menu> */}
                 
                      <Popup />
                   
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="block lg:hidden my-[50px]">
        <div className="grid lg:grid-cols-2 gap-[40px]">
          <div
            data-aos="fade-down"
            className="flex flex-col items-start justify-center"
          >
            {isLoading ? (
              <div className="space-y-3 w-full">
                <div className="w-32 h-6 bg-gray-200 animate-pulse"></div>
                <div className="w-64 h-8 bg-gray-200 animate-pulse"></div>
                <div className="w-full h-4 bg-gray-200 animate-pulse"></div>
                <div className="w-full h-4 bg-gray-200 animate-pulse"></div>
                <div className="w-40 h-10 bg-gray-200 animate-pulse mt-3"></div>
              </div>
            ) : (
              <>
                <h1 className="font-['lora'] text-sm text-white bg-red-700 px-2 mb-3 uppercase font-semibold">
                  About Campus
                </h1>
                <h1 className="text-2xl font-bold lg:font-semibold mb-3 lg:text-4xl text-[#2f2f2f]">
                  Welcome to{" "}
                  <span className="caela text-[#a51c30]">THS LUCKNOW</span>
                </h1>
                <h3 className="text-md font-semibold lg:text-lg text-gray-900">
                  Our school campus is designed to foster both academic
                  excellence and personal development.
                  <span className="text-[#a51c30] font-bold">
                    {" "}
                    State-of-the-art{" "}
                  </span>
                  classrooms, fully-equipped labs, and modern sports facilities
                  ensure a well-rounded education.
                </h3>
                <br />
                <h4 className="text-md lg:text-md font-semibold text-gray-800">
                  Our campus also includes dedicated spaces for extracurricular
                  activities, arts, and technology integration, helping students
                  to explore and enhance their skills. Safety and hygiene are
                  prioritized with{" "}
                  <span className="text-[#a51c30] font-bold">24 x 7 </span>{" "}
                  security and well-maintained infrastructure. We aim to create
                  a nurturing and stimulating environment where every student
                  can thrive.
                </h4>
                <div className={"mt-3"}>
                  {/* <Menu allowHover={true}>
                    <MenuHandler>
                      <button
                        className="font-sans flex text-md justify-center gap-2 items-center mx-auto shadow-xl text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-5 py-2 overflow-hidden border-2 group"
                        type="submit"
                      >
                        Book A School Tour
                      </button>
                    </MenuHandler>
                    <MenuList className="bg-[#213153] flex flex-col gap-3 p-3 rounded-lg shadow-lg">
                      <a
                        href="https://calendly.com/tenderheartskrd/30min"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS International (Kursi Road)
                      </a>
                      <a
                        href="https://calendly.com/tenderheartsjr/30min?preview_source=et_card&month=2025-03"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS Mahanagar Junior
                      </a>
                      <a
                        href="https://calendly.com/tenderheartssr/30min?month=2025-03&date=2025-03-21"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS Mahanagar Senior
                      </a>
                      <a
                        href="https://calendly.com/thsjkp/30min"
                        target="_blank"
                        className="bg-gray-200 hover:bg-white text-black transition-all px-2 py-1 rounded-lg font-semibold"
                      >
                        THS Jankipuram
                      </a>
                    </MenuList>
                  </Menu> */}
                  
                      <Popup />
                    
                </div>
              </>
            )}
          </div>
          <div data-aos="fade-down" className="homeAbout_img relative shadow">
            {isLoading ? (
              <div className="w-full h-[300px] bg-gray-200 animate-pulse"></div>
            ) : (
              <img
                loading="lazy"
                src="/assets/images/homeAbout.webp"
                alt="image not found"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeAbout;
