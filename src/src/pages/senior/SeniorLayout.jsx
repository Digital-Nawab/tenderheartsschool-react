import React, { useEffect } from "react";
import Footer from "../../layout/Footer";
import { RxCross2 } from "react-icons/rx";
import { NavLink, useLocation } from "react-router-dom";
import Button from "../../utils/Button";
import { Dialog, DialogBody } from "@material-tailwind/react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { BiSolidPhoneCall } from "react-icons/bi";
import BranchNavbar from "../../layout/BranchNavbar";
import PayFees from "../../layout/PayFee";

function SeniorLayout({ children }) {
  const data = {
    branch: "/mahanagar-(senior)-branch",
    navbar: [
    //   { name: "Home", url: "/mahanagar-(senior)-branch/home" },
      { name: "About", url: "/mahanagar-(senior)-branch/about" },
      { name: "Gallery", url: "/mahanagar-(senior)-branch/gallery" },
      { id: 8, name: "Prospectus", url: "/mahanagar-(senior)-branch/prospectus" },
      { id: 8, name: "Fee Structure", url: "/mahanagar-(senior)-branch/fee_structure" },
      { id: 11, name: "Time Table", url: "/mahanagar-(senior)-branch/time_table" },
      { id: 11, name: "Syllabus", url: "/mahanagar-(senior)-branch/syllabus" },
    //   { name: "Contact", url: "/mahanagar-(senior)-branch/contact" },
    //   { name: "Career", url: "/mahanagar-(senior)-branch/career" },
    ],
    academic_info: [
      { id: 2, name: "Holidays", url: "/mahanagar-(senior)-branch/holiday" },
      {
        id: 3,
        name: "Admission Procedure",
        url: "/mahanagar-(senior)-branch/admission",
      },
      { id: 3, name: "FAQ", url: "/mahanagar-(senior)-branch/faq" },
      {
        id: 4,
        name: "Special Assembly",
        url: "/mahanagar-(senior)-branch/special_assembly",
      },
      {
        id: 5,
        name: "School Uniform",
        url: "/mahanagar-(senior)-branch/school_uniform",
      },
      { id: 6, name: "Book List", url: "/mahanagar-(senior)-branch/book_list" },
      {
        id: 7,
        name: "Assessment Scheme",
        url: "/mahanagar-(senior)-branch/assesment",
      },
      
      { id: 12, name: "Co-Curricular", url: "/mahanagar-(senior)-branch/co_curricular" },
    ],
  };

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

  return (
    <div>
      <div>
        <BranchNavbar data={data} />
        {/* <ul className="fixed right-0 z-40 top-1/2">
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
        {/* <button
          onClick={handleOpen}
          className="-rotate-90  fixed z-40 text-white  bg-[#a51c30] -mr-14 px-3 py-1 right-[0px] capitalize top-1/3"
        >
          Admission Open
        </button> */}
        <Dialog size="sm" open={open} handler={handleOpen}>
          <DialogBody>
            <div className="relative p-4  flex flex-col gap-3">
              <h1 className="font-['lora'] text-2xl lg:text-5xl text-[#2f2f2f]">
                Send Us{" "}
                <span className="font-['lora'] text-[#a51c30]">Message</span>
              </h1>
              <p className="lg:text-xl">
                Fill out the form, and we'll get back to you shortly!
              </p>
              <div>
                <form action="" className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-black font-[500]" htmlFor="name">
                      Your Name
                    </label>
                    <input
                      className="border-[1px] border-gray-400 p-3 "
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-black font-[500]" htmlFor="phone">
                      Phone
                    </label>
                    <input
                      className="border-[1px] border-gray-400 p-3 "
                      type="text"
                      name="phone"
                      id="phone"
                      placeholder="Phone Number"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-black font-[500]" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      className="border-[1px] border-gray-400 p-3 "
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Email Address
"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-black font-[500]" htmlFor="sub">
                      Subject
                    </label>
                    <input
                      className="border-[1px] border-gray-400 p-3 "
                      type="text"
                      name="sub"
                      id="sub"
                      placeholder="Subject"
                    />
                  </div>
                  <div className="col-span-2 flex flex-col gap-1">
                    <label className="text-black font-[500]" htmlFor="textarea">
                      Message
                    </label>
                    <textarea
                      className="border-[1px] border-gray-400 p-3 "
                      name="textarea"
                      id="textarea"
                      placeholder="your Message"
                    ></textarea>
                  </div>
                </form>
                <div className="flex justify-end w-full mt-3">
                  <Button onClick={handleOpen}>Send Now</Button>
                </div>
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
                      <PayFees />
        
        <section className="flex justify-center pb-[20px] pt-[80px] bg-[#213153]">
          <div data-aos="zoom-in" className="container mx-4">
            <Footer />
          </div>
        </section>
        <div>
          <div className="flex justify-center py-2 bg-[#2f2f2f] text-white">
            <p className="text-center">
              &copy; 2024 THS Lko. All rights reserved, Designed By 🤍 Digital
              Nawab
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeniorLayout;
