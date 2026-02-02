import React, { useEffect, useState } from "react";
import Footer from "./Footer.jsx";
import NavBar from "./NavBar.jsx";
import PayFee from "./PayFee.jsx";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Button,
} from "@material-tailwind/react";
import { BiSolidPhoneCall } from "react-icons/bi";
import { RiWhatsappFill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { NavLink, useLocation, useParams } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import axios from "axios";
import MyForm from "../utils/Form.jsx";
function Layout({ children }) {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);
  const { pathname } = useLocation();
  console.log(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (pathname == "/admission") {
      setOpen(true);
    }
  }, []);

  const [formData, setFormData] = useState({
    parent_name: "",
    phone: "",
    dob: "",
    child_name: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://ths.digitalnawab.com/api/enquiry",
        formData
      );
      console.log("Response:", response.data);
      alert("Form submitted successfully");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form");
    }
  };

  return (
    <div>
      <NavBar />
      {/* <ul className="lg:fixed hidden right-0 z-40 top-1/2">
        <li className="bg-[#213153] p-1">
          <a href="tel:+918176063900 " className=" text-xl text-white ">
            <BiSolidPhoneCall className="" />
          </a>
        </li>
        <li className="bg-green-900 p-1 mt-2">
          <a
            href="https://wa.me/+917054070999 "
            className=" text-xl text-white "
          >
            <RiWhatsappFill className="" />
          </a>
        </li>
        <li className="bg-[#213153] p-1 mt-2">
          <a
            href="https://www.facebook.com/THSLucknow "
            className=" text-xl text-white "
          >
            <FaFacebook className="" />
          </a>
        </li>
        <li className="bg-pink-900 p-1 mt-2">
          <a
            href="https://www.instagram.com/thslucknow/ "
            className=" text-xl text-white "
          >
            <FaInstagram className="" />
          </a>
        </li>
      </ul> */}
      <div className=" lg:hidden fixed w-full z-40 text-white bg-white flex justify-center   px-3 py-3 capitalize bottom-0">
        <div className="flex justify-center w-full gap-3">
          <a
            href="https://wa.me/+917054070999 "
            target="_blank"
            // onClick={handleOpen}
            className="  z-40 text-white w-full text-center text-lg font-semibold rounded-xl shadow-xl  bg-[#1fb657]   py-1  capitalize  "
          >
            WhatsApp Now
          </a>
          <a
            target="_blank"
            href="tel:+918176063900 "
            // onClick={handleOpen}
            className="  z-40 text-white w-full text-center text-lg font-semibold rounded-xl shadow-xl  bg-blue-900   py-1  capitalize  "
          >
            Call Now
          </a>
        </div>
      </div>

      <Dialog size="sm" open={open} handler={handleOpen} className="">
        <DialogBody className=" overflow-scroll">
          <div className="relative p-4  flex flex-col gap-3">
            <h1 className="font-['lora'] text-2xl lg:text-5xl text-[#2f2f2f]">
              Send Us{" "}
              <span className="font-['lora'] text-[#a51c30]">Message</span>
            </h1>
            <p className="lg:text-xl">
              Fill out the form, and we'll get back to you shortly!
            </p>
            <div>
              <MyForm />
            </div>

            <NavLink
              onClick={handleOpen}
              className="absolute top-0 right-0 text-2xl"
            >
              <RxCross2 />
            </NavLink>
          </div>
        </DialogBody>
      </Dialog>
      {/* <button
        onClick={handleOpen2}
        className="-rotate-90  fixed z-40 text-white  bg-[#a51c30] -mr-14 px-3 py-1 right-[0px] capitalize top-2/3"
      >   
        Admission Open
      </button> */}

      <main className="">{children}</main>
      <PayFee />
      <section className="flex justify-center pb-[20px] pt-[80px] bg-[#213153]">
        <div data-aos="zoom-in" className="container mx-4">
          <Footer />
        </div>
      </section>
      <div className="lg:pb-0 pb-[60px]">
        <div className="flex justify-center py-2 bg-[#2f2f2f] text-white">
          <p className="text-center">
            &copy; 2024 THS Lko. All rights reserved, Designed By{" "}
            <a href="https://www.digitalnawab.com/" target="_blank">
              🤍 Digital Nawab
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Layout;
