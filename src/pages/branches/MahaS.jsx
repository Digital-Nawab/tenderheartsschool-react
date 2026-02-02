import React, { useEffect, useState } from "react";
import BranchLayout from "../../layout/BranchLayout";
import About from "../../components/kursiBranch/About";
import Feature from "../../components/kursiBranch/Features";
import Gallery from "../../components/kursiBranch/Gallery";
import Testimonial from "../../components/kursiBranch/Testimonial";
import { useLocation } from "react-router-dom";
import Accord from "../../components/home/Accord";
import SeniorLayout from "../senior/SeniorLayout";
import Button from "../../utils/Button";
import MyForm from "../../utils/Form";

function MahaS() {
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

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const images = ["assets/banner/sr.png", "assets/banner/srMob.png"];

    const loadImages = images.map((src) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = resolve;
      });
    });

    Promise.all(loadImages).then(() => setIsLoading(false));
  }, []);
  return (
    <div>
      <div>
        <SeniorLayout>
          <div>
            {/* Desktop Banner */}
            {isLoading ? (
              <div className="h-[50vh] lg:block hidden bg-gray-300 animate-pulse"></div>
            ) : (
              <div
                className="h-[50vh] lg:block hidden bg-cover bg-no-repeat p-0"
                style={{ backgroundImage: "url('assets/banner/sr.png')" }}
              ></div>
            )}

            {/* Mobile Banner */}
            {isLoading ? (
              <div className="h-[50vh] block lg:hidden bg-gray-300 animate-pulse"></div>
            ) : (
              <div
                className="h-[50vh] block lg:hidden bg-cover bg-no-repeat p-0"
                style={{ backgroundImage: "url('assets/banner/srMob.png')" }}
              ></div>
            )}
          </div>
          <section className="flex justify-center ">
            <div className="container mx-4">
              <div>
                <div>
                  <div className="lg:my-[100px] my-[50px]">
                    <div className="grid lg:grid-cols-2 gap-[40px]">
                      <div
                        data-aos="fade-down"
                        className="flex flex-col items-start justify-center "
                      >
                        <h1 className="font-['lora'] text-white bg-red-700 px-2 uppercase font-semibold">
                          About Campus
                        </h1>
                        <h1 className="font-['lora'] font-semibold w-full text-start text-2xl lg:text-4xl mb-4 text-[#2f2f2f]">
                          Welcome to THS{" "}
                          <span className="font-['lora'] text-2xl lg:text-4xl block w-full text-start text-[#a51c30]">
                            Mahanagar Senior
                          </span>
                        </h1>
                        <h3 className="text-md lg:text-lg font-semibold text-gray-900">
                          At THS,we ensures that every child in the Preschool
                          feels value, is represented and challenged to meet
                          their own unique potential.
                        </h3>
                        <br />
                        <h4 className="text-md lg:text-lg font-semibold text-gray-900">
                          Tender Hearts School was started on 12th September
                          1986 by Sri Ram Memorial Society for the promotion of
                          education. The founder Principal of T.H.S. is Mrs.
                          Roopa Khanna. Mrs. Khanna has specialization of more
                          than 40 years in child psychology and in methods of
                          childhood adaption to academics. Her contribution to
                          the cause of education has been immense.
                        </h4>
                        <Button
                          to="/mahanagar-(senior)-branch/about"
                          title="Read More"
                        />
                      </div>
                      <div
                        data-aos="fade-down"
                        className="flex items-center h-full"
                      >
                        <div className="homeAbout_img relative h-fit">
                          <img
                            loading="lazy"
                            src="/assets/images/senior.webp"
                            alt="image not found"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
                <div
                  data-aos="fade-down"
                  className="lg:block hidden col-span-3"
                >
                  <div className="p-4 lg:p-8 flex flex-col gap-4">
                    <h1 className="lg:text-5xl text-2xl font-semibold font-['lora'] text-[#2a166e]">
                      Enquire Now
                    </h1>
                    <p className="text-xl ">
                      Choosing the right school is one of the most important
                      decisions you’ll make for your child’s future. At THS, we
                      are here to help guide you through that journey. Whether
                      you have questions about our curriculum, facilities, or
                      admissions process, we welcome your enquiry. Please fill
                      out the form below to start the conversation, and a member
                      of our Admissions Team will be in touch to provide the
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
        </SeniorLayout>
      </div>
    </div>
  );
}

export default MahaS;
