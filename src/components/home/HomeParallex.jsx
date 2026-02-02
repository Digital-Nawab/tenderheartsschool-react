import React from "react";
import Button from "../../utils/Button";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
} from "@material-tailwind/react";

import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import Popup from "../../utils/Tour";
import { LongDialog } from "../../utils/Test";

function HomeParallex() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);
  return (
    <div
      className=" lg:mt-[100px] mt-[50px]  bg-fixed bg-center bg-cover bg-no-repeat h-[45vh] lg:h-[45vh] "
      style={{
        backgroundImage: "url('assets/images/Backdrop.webp')",
      }}
    >
      <div className="bg-[#1f3a92]/80 w-full h-full flex justify-center items-center">
        <div className="container mx-auto grid lg:grid-cols-2 gap-4 lg:p-0 p-3">
          <div>
            <h1 className="text-3xl lg:text-left text-center lg:text-6xl text-white font-['lora'] font-semibold">
              Start your child’s THS Journey
            </h1>
          </div>
          <div className="flex flex-col justify-center items-center lg:items-start gap-5 text-white">
            <h1 className="text-2xl hidden lg:block font-semibold ">
              Unlock your child's full potential with a world-class education.
            </h1>
            <h1 className="lg:text-lg lg:text-left text-center ">
              Visit our beautiful campus and discover first-hand what a THS
              education is all about. Experience the vibrant community and see
              what life will be like when you join our outstanding family.
            </h1>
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
            {/* <button onClick={handleOpen}>Open Dialog</button> */}
            
                <Popup  />
                {/* <LongDialog /> */}
             
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeParallex;
