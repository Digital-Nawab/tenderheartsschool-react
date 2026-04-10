import React, { useEffect } from "react";
import Layout from "../../layout/Layout";
import About from "../../components/kursiBranch/About";
import Feature from "../../components/kursiBranch/Features";
import Gallery from "../../components/kursiBranch/Gallery";
import Testimonial from "../../components/kursiBranch/Testimonial";
import { useLocation } from "react-router-dom";
import Accord from "../../components/home/Accord";
// import KursiLayout from "../../layout/KursiLayout";
import KursiLayout from "../Kursi/KursiLayout";
import Button from "../../utils/Button";
import MyForm from "../../utils/Form";

function Kursi() {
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
  return (
    <KursiLayout>
      <div
        className=" h-[50vh] bg-cover lg:block hidden bg-no-repeat p-0  "
        style={{
          backgroundImage: "url('/assets/banner/krdBanner.webp')",
        }}
      ></div>
      <div
        className=" block lg:hidden h-[50vh] bg-cover bg-no-repeat p-0  "
        style={{
          backgroundImage: "url('/assets/banner/krdMob.webp')",
        }}
      ></div>
      <section className="flex justify-center">
        <div className="container mx-4">
          <About title="International" img={"/assets/images/krdAbout.webp"} />
          <Feature />
          <div id="gallery">
            <Gallery />
          </div>
        </div>
      </section>
      <section
        className="flex justify-center  bg-cover "
        style={{
          backgroundImage: "url('assets/images/bg2.webp')",
        }}
      >
        <div className="container ">
          <Accord />
        </div>
      </section>
      <section className="flex justify-center bg-[#213153]/10">
        <div className="container mx-4">{/* <Testimonial /> */}</div>
      </section>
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
                  decisions you’ll make for your child’s future. At THS, we are
                  here to help guide you through that journey. Whether you have
                  questions about our curriculum, facilities, or admissions
                  process, we welcome your enquiry. Please fill out the form
                  below to start the conversation, and a member of our
                  Admissions Team will be in touch to provide the information
                  you need.
                </p>
              </div>
            </div>
            <div className="lg:col-span-2 lg:mt-0 mt-5">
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
                <MyForm/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </KursiLayout>
  );
}

export default Kursi;
