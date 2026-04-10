import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import Layout from "../layout/Layout";
import Button from "../utils/Button";
import HomeAbout from "../components/home/HomeAbout";
import Heading from "../utils/Heading";
// import Button from "../utils/Button";
import Unique from "../components/home/Unique";
import HomeMessage from "../components/home/HomeMessage";
import HomeParallex from "../components/home/HomeParallex";
import StatsCounter from "../components/home/StatsCounter";
import Slider from "../components/home/Slider";
import WhyChoose from "../components/home/WhyChoose";
import Features from "../components/home/Features";
import Steps from "../components/home/Steps";
import Gallery from "../components/home/Gallery";
import VdoSlider from "../components/home/VdoSlider";
import Journey from "../components/home/Journey";
import Accord from "../components/home/Accord";
import SlideGallery from "../components/home/SlideGallery";
import { NavLink, useLocation } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import Rounded from "../components/home/Rounded";
import History from "../components/home/Hstory";
import MyForm from "../utils/Form";
import CertificationSection from "../components/home/CertificationSection";

function usePopupLogic() {
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [showImagePopup, setShowImagePopup] = useState(false);

  useEffect(() => {
    const popupShown = sessionStorage.getItem("popupShown");

    if (!popupShown) {
      setTimeout(() => {
        setShowVideoPopup(true);
      }, 5000); // Show video popup after 10 sec

      sessionStorage.setItem("popupShown", "true");
    }
  }, []);

  const handleCloseVideoPopup = () => {
    setShowVideoPopup(false);

    // After 5 sec of closing video, show the image popup
    setTimeout(() => {
      setShowImagePopup(true);
    }, 5000);
  };

  const handleCloseImagePopup = () => {
    setShowImagePopup(false);
  };

  return {
    showVideoPopup,
    showImagePopup,
    handleCloseVideoPopup,
    handleCloseImagePopup,
  };
}

function Home() {
  const [isBannerLoaded, setIsBannerLoaded] = useState(false);
  const [open2, setOpen2] = React.useState(true);
  const {
    showVideoPopup,
    showImagePopup,
    handleCloseVideoPopup,
    handleCloseImagePopup,
  } = usePopupLogic();

  const location = useLocation();

  useEffect(() => {
    // Check if the hash exists in the URL
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  const handleOpen2 = () => setOpen2(!open2);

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
    <>
      <Dialog size="md" open={showVideoPopup} handler={handleCloseVideoPopup}>
        <DialogBody className="relative">
          {/* <video autoPlay muted width="100%" controls>
            <source
              src="https://www.parvatias.com/logo/homeThs.webm"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video> */}
          <img
              src="/assets/images/popup.webp"
              type="image/webp"
           />
          <button
            className="absolute top-2 right-2 bg-white rounded-full p-1 font-bold text-2xl"
            onClick={handleCloseVideoPopup}
          >
            <RxCross2 />
          </button>
        </DialogBody>
      </Dialog>
      <Dialog size="md" open={showImagePopup} handler={handleCloseImagePopup}>
        <DialogBody className="relative">
          <img
            loading="lazy"
            src="/logo/CertAFS.jpg"
            onLoad={() => setIsBannerLoaded(true)}
            onError={() => setIsBannerLoaded(true)}
            className=""
            alt=""
          />
          <div>
            <div className="flex justify-center mt-2">
              <NavLink to="/admission">
                <button
                  className="font-sans flex  text-md justify-center gap-2 items-center mx-auto shadow-xl  text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-5 py-2 overflow-hidden border-2  group"
                  type="submit"
                >
                  <div className="flex items-center justify-center ">
                    <div className="relative">
                      {/* Outer Pulsating Circle */}
                      <div className="absolute inset-0 bg-white rounded-full opacity-75 animate-pulse-circle"></div>
                      {/* Inner Circle */}
                      <div className="relative w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  Admission Open
                </button>
              </NavLink>
            </div>
          </div>
          <NavLink
            onClick={handleCloseImagePopup}
            className="absolute top-0 bg-white rounded-full p-1 font-bold right-0 text-2xl"
          >
            <RxCross2 />
          </NavLink>
        </DialogBody>
      </Dialog>
      <Layout>
        <Slider />
        <section className="flex relative z-0 justify-center overflow-hidden items-center  bg-[url('https://shivnadarschool.edu.in/sites/all/themes/sns/images/ourschool-homebgimg.webp')] bg-cover py-[20px] lg:py-[30px] ">
          <div className="container mx-auto">
            <Unique />
          </div>
        </section>

        {/* <section
          data-aos="fade-down"
          className="flex overflow-hidden justify-center mb-8 bg-gray-100 lg:bg-white "
        >
          <div className="container mx-8 2xl:mx-[150px]">
            <StatsCounter />
          </div>
        </section> */}
        <History />

        <section
          className="flex relative overflow-hidden justify-center z-0 items-center   bg-cover "
          style={{
            backgroundImage: "url('assets/images/s.webp')",
          }}
        >
          <div className="container mx-2 ">
            <div>
              <HomeAbout />
            </div>
          </div>
          {/* <div className="absolute w-full overflow-hidden -z-10 h-full top-0 ">
            <div className="flex relative  w-full h-full items-start justify-between ">
              <div className="absolute bottom-20 right-0 w-[150px] h-[150px] rotate-45">
                <img loading="lazy"
                  className="w-8 opacity-30 animate-circular"
                  src="/assets/images/ball.svg"
                  alt=""
                />
              </div>
              <div className="absolute top-10 lg:top-20 opacity-35 opacity-1 lg:left-0 w-[150px] h-[150px] rotate-45">
                <img loading="lazy"
                  className="w-5  animate-rotateScale"
                  src="/assets/images/plus.svg"
                  alt=""
                />
              </div>
              <div className="absolute top-10 hidden lg:block right-0 w-[150px] h-[150px] rotate-45">
                <img loading="lazy"
                  className="w-5  animate-rotateScale"
                  src="/assets/images/plus.svg"
                  alt=""
                />
              </div>
            </div>
          </div> */}
        </section>


        {/* Certification Section */}
        <div>
          <CertificationSection />
        </div>

        <div className="block lg:hidden">
          <section className="grid z-0 relative overflow-hidden lg:grid-cols-2 gap-12 mt-12 lg:my-[80px]  bg-cover">
            <div
              data-aos="fade-down"
              data-aos-duration="800"
              className="h-[50vh] py-5 pr-5 bg-[#a51c30]  w-full relative"
            >
              <div
                className=" hidden lg:flex  justify-end  items-end  bg-cover pb-5 !h-[50vh] lg:h-auto"
                style={{
                  backgroundImage: "url('assets/images/side.webp')",
                }}
              >
                <div className="bg-white/80  lg:w-[35%] p-4 flex flex-col gap-4">
                  <p className="text-black text-md lg:text-lg ">
                    Education is the most powerful weapon which you can use to
                    change the world.
                  </p>
                  <div>
                    <h3 className=" text-lg lg:text-xl font-semibold font-['lora']">
                      Nelson Mandela
                    </h3>
                    {/* <h2 className="text-md lg:text-lg font-semibold">Designer</h2> */}
                  </div>
                </div>
              </div>
              <div
                className=" flex lg:hidden  justify-end  items-end  bg-cover pb-1 !h-[50vh] lg:h-auto"
                style={{
                  backgroundImage: "url('assets/images/quote.png')",
                }}
              >
                <div className="bg-white/70  lg:w-[35%] p-4 flex flex-col gap-4">
                  <p className="text-black text-md lg:text-lg ">
                    Education is the most powerful weapon which you can use to
                    change the world.
                  </p>
                  <div>
                    <h3 className=" text-lg lg:text-xl text-end font-semibold font-['lora']">
                      - Nelson Mandela
                    </h3>
                    {/* <h2 className="text-md lg:text-lg font-semibold">Designer</h2> */}
                  </div>
                </div>
              </div>
            </div>
            <div
              data-aos="fade-down"
              data-aos-duration="800"
              className="flex flex-col  items-start justify-center gap-6 lg:w-[68%] p-3 "
            >
              {/* <h1 className="font-['lora'] text-2xl font-semibold lg:font-normal lg:text-4xl  ">
                <span className="font-['lora'] text-2xl lg:text-4xl font-semibold text-[#a51c30]">
                  Knowledge
                </span>
                will bring you the opportunity to make a difference
              </h1> */}
            </div>
          </section>
        </div>

        {/* <section className="flex relative justify-center items-center mt-[30px] lg:mt-[50px]  lg:py-[60px] ">
          <div className="container mx-8 lg:mx-[100px]">
            <Journey />
          </div>
        </section> */}

        <section className="flex py-12 overflow-hidden justify-center bg-gray-200 bg-cover ">
          <div className="container ">
            <WhyChoose />
          </div>
        </section>
        <HomeParallex />

        {/* <section className="flex my-[50px] relative justify-center  bg-cover ">
          <div className="container ">
            <SlideGallery />
          </div>
          <div className="absolute w-full overflow-hidden -z-10 h-full top-0 ">
            <div className="flex relative  w-full h-full items-start justify-between ">
              <img loading="lazy"
                className="w-[50px] lg:w-[150px] absolute lg:right-12 top-0 z-0 animate-pendulum "
                src="/assets/images/3.svg"
                alt=""
              />

              <div className="absolute bottom-0 lg:bottom-20 left-0 w-[150px] z-50 h-[150px] rotate-45">
                <img loading="lazy"
                  className="w-12  animate-circular"
                  src="/assets/images/ball.svg"
                  alt=""
                />
              </div>
              <div className="absolute top-0 lg:top-20 right-0 lg:left-20 w-[150px] h-[150px] rotate-45">
                <img loading="lazy"
                  className="w-5  animate-rotateScale"
                  src="/assets/images/plus.svg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section> */}
        <section className="flex my-2 lg:my-[50px] overflow-hidden relative justify-center  bg-cover ">
          <div className="container ">
            <Gallery />
          </div>
          {/* <div className="absolute w-full overflow-hidden -z-10 h-full top-0 ">
            <div className="flex relative  w-full h-full items-start justify-between ">
              <img loading="lazy"
                className="w-[50px] lg:w-[150px] absolute lg:right-12 top-0 z-0 animate-pendulum "
                src="/assets/images/3.svg"
                alt=""
              />

              <div className="absolute bottom-0 lg:bottom-20 left-0 w-[150px] z-50 h-[150px] rotate-45">
                <img loading="lazy"
                  className="w-12  animate-circular"
                  src="/assets/images/ball.svg"
                  alt=""
                />
              </div>
              <div className="absolute top-0 lg:top-20 right-0 lg:left-20 w-[150px] h-[150px] rotate-45">
                <img loading="lazy"
                  className="w-5  animate-rotateScale"
                  src="/assets/images/plus.svg"
                  alt=""
                />
              </div>
            </div>
          </div> */}
        </section>

        <Rounded />

        {/* <section className="flex justify-center overflow-hidden mt-12 bg-gray-200  bg-cover">
          <div className="container mx-8 2xl:mx-[150px]">
            <VdoSlider />
          </div>
        </section> */}

        {/* <section className="flex overflow-hidden justify-center  ">
          <div
            className="bg-cover  w-full "
            style={{
              backgroundImage: "url('assets/images/bg2.webp')",
            }}
          >
            <div className="container mx-auto py-[30px]">
              <div className="flex flex-col justify-center items-center gap-6">
                <h1 className="font-['lora']  text-center text-2xl lg:text-5xl font-semibold text-white">
                  Admissions{" "}
                  <span className="font-['lora'] text-yellow-500"> Open! </span>
                </h1>
                <p className="lg:text-xl text-center text-gray-100">
                  {" "}
                  Join Tender Hearts School for a bright and enriching learning
                  experience.
                </p>
                <NavLink
                  to="/admission"
                  className="bg-blue-500 flex items-center gap-3 text-white text-xl font-semibold py-2 px-6 rounded hover:bg-blue-600"
                >
                  <div className="flex items-center justify-center ">
                    <div className="relative">
                      
                      <div className="absolute inset-0 bg-white rounded-full opacity-75 animate-pulse-circle"></div>
                      
                      <div className="relative w-5 h-5 bg-white rounded-full"></div>
                    </div>
                  </div>
                  Apply Now
                </NavLink>
              </div>
            </div>
          </div>
        </section> */}
        {/* <section className="flex justify-center lg:my-[100px] my-[50px]">
          <div className="container mx-4">
            <Steps />
          </div>
        </section> */}

        <section
          id="enquiry"
          className="flex justify-center lg:my-[70px] my-[30px]"
        >
          <div className="container mx-4">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 lg:gap-12">
              <div data-aos="fade-down" className="lg:block hidden col-span-3">
                <div className="p-4 lg:p-8 flex flex-col gap-4">
                  <h1 className="lg:text-5xl text-2xl font-semibold font-['lora'] text-[#2a166e]">
                    Enquire Now
                  </h1>
                  <p className="text-xl ">
                    Choosing the right school is one of the most important
                    decisions you’ll make for your child’s future. At THS, we
                    are here to help guide you through that journey. Whether you
                    have questions about our curriculum, facilities, or
                    admissions process, we welcome your enquiry. Please fill out
                    the form below to start the conversation, and a member of
                    our Admissions Team will be in touch to provide the
                    information you need.
                  </p>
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
        </section>
      </Layout>
    </>
  );
}

export default Home;
