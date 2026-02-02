import { CircleX } from "lucide";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";

import {
  Drawer,
  Button,
  Typography,
  IconButton,
} from "@material-tailwind/react";

function PayFees() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const [open, setOpen] = useState(false);

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  return (
    <div className="relative">
      {/* Sidebar */}
      <div
        className={`fixed top-1/2 right-0 w-[250px] h-96 bg-gray-200 text-white shadow-lg transition-transform duration-300 z-[1000] transform -translate-y-1/2 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-between items-center border-b border-gray-600">
          <h2 className="text-lg font-semibold text-black">Select Branch</h2>
          <button onClick={toggleSidebar} className="text-black text-2xl">
            <RxCross2 />
          </button>
        </div>
        <ul className="p-4 space-y-3">
          <li>
            <a
              href="#"
              target="_blank"
              className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
            >
              THS International (Kursi Road)
            </a>
          </li>
          <li>
            <a
              href="#"
              target="_blank"
              className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
            >
              THS Jankipuram
            </a>
          </li>
          <li>
            <a
              href="#"
              target="_blank"
              className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
            >
              THS Mahanagar Senior
            </a>
          </li>
          <li>
            <a
              href="#"
              target="_blank"
              className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
            >
              THS Mahanagar Junior
            </a>
          </li>
        </ul>
      </div>

      {/* Floating Button */}
      <button
        // onClick={toggleSidebar}
        onClick={openDrawer}
        className={`fixed right-[-70px] top-1/3 ${
          isOpen ? "z-[900]" : "z-[1100]"
        } w-[180px] h-[37px] bg-[#A51C30] font-semibold text-white rounded-b-lg rotate-90`}
      >
        Pay Fees
      </button>

      <Drawer
        placement="right"
        open={open}
        onClose={closeDrawer}
        className="p-4 !h-[330px]  !top-1/3 !right-0 "
      >
        <div className="mb-4 border-b border-black/50 flex items-center justify-between">
          <Typography variant="h5" color="blue-gray">
            Select Branch
          </Typography>
          <IconButton variant="text" color="blue-gray" onClick={closeDrawer}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </IconButton>
        </div>
        <div className="  w-full h-full ">
          <ul className=" space-y-3">
            <li>
              <a
                href="https://thskrb.sms.m-cms.com/"
                target="_blank"
                className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
              >
                THS International (Kursi Road)
              </a>
            </li>
            <li>
              <a
                href="https://thsjpb.sms.m-cms.com/"
                target="_blank"
                className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
              >
                THS Jankipuram
              </a>
            </li>
            <li>
              <a
                href="https://thsmsb.sms.m-cms.com/"
                target="_blank"
                className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
              >
                THS Mahanagar Senior
              </a>
            </li>
            <li>
              <a
                href="https://thsmjb.sms.m-cms.com/"
                target="_blank"
                className="block px-4 py-2 bg-[#213153] text-white text-md rounded-lg transition duration-300 hover:bg-gray-700 hover:shadow-md"
              >
                THS Mahanagar Junior
              </a>
            </li>
          </ul>

          <div className="mt-2 text-xs text-gray-900 text-center">
            <b>Note -:</b> For Login details please visit nearest branch
          </div>
        </div>
      </Drawer>
    </div>
  );
}

export default PayFees;
