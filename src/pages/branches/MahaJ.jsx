import React, { useEffect } from "react";
import BranchLayout from "../../layout/BranchLayout";
import About from "../../components/kursiBranch/About";
import Feature from "../../components/kursiBranch/Features";
import Gallery from "../../components/kursiBranch/Gallery";
import Testimonial from "../../components/kursiBranch/Testimonial";
import { useLocation } from "react-router-dom";
import Kids from "../../components/junior/Kids";
import JrAbout from "../../components/junior/JrAbout";
import JouniorLayout from "../Jounior/JouniorLayout";
import Accord from "../../components/home/Accord";
import Button from "../../utils/Button";
import MyForm from "../../utils/Form";

function MahaJ() {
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
    <div>
      <div>
        <JouniorLayout>
          <div
            className=" h-[50vh] bg-cover lg:block hidden bg-no-repeat p-0  "
            style={{
              backgroundImage: "url('/assets/banner/Jr.webp')",
            }}
          ></div>
          <div
            className=" block lg:hidden h-[50vh] bg-cover bg-no-repeat p-0  "
            style={{
              backgroundImage: "url('/assets/banner/JrMob.png')",
            }}
          ></div>
          <section className="flex px-2 flex-col items-center justify-center ">
            <div className="container ">
              <JrAbout
                title="Mahanagar (Junior)"
                img={"/assets/images/jrAbout1.png"}
              />
              <Feature />
              <div className="flex justify-center mb-5">
                <img loading="lazy" src="/assets/images/rainbow.png" alt="" />
              </div>

              <div id="gallery">
                <Gallery />
              </div>
            </div>
          </section>

          <Kids />

          {/* <section
            className="flex justify-center  px-2 bg-cover "
            style={{
              backgroundImage: "url('assets/images/bg2.webp')",
            }}
          >
            <div className="container ">
              <Accord />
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
        </JouniorLayout>
      </div>
    </div>
  );
}

export default MahaJ;
