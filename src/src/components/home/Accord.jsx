import React from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
function Icon({ id, open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="white"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="white"
      className={`${id === open ? "rotate-180" : ""} h-5 w-5 transition-transform`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}

function Accord() {
  const [open, setOpen] = React.useState(0);
  const [alwaysOpen, setAlwaysOpen] = React.useState(true);

  const handleAlwaysOpen = () => setAlwaysOpen((cur) => !cur);
  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <div className="lg:py-[100px] py-[50px]">
      <div data-aos="fade-down" className="flex flex-col justify-center items-center mb-12 gap-4">
        {/* <p className="uppercase text-white bg-red-700 px-2 text-lg font-['lora'] font-semibold ">
            Our Branches
          </p> */}

        <h1 className="font-['lora'] text-3xl lg:text-5xl font-semibold text-[#fff]">
          Our <span className="font-['lora'] text-blue-100">Facilities</span>
        </h1>
      </div>
      <div data-aos="fade-down">
        <div className="mt-12">
          <Swiper
            loop={true}
            autoplay={{
              delay: 1500,
              disableOnInteraction: false,
            }}
            speed={1000}
            // navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
            spaceBetween={10}
            // centeredSlides={true}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 0,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            onSwiper={(swiper) => console.log(swiper)}
          >
            <SwiperSlide>
              <div className="rounded-3xl overflow-hidden">
                <img loading="lazy"
                  className="w-full"
                  src="/assets/images/facility/2.webp"
                  alt=""
                />
                <div className="bg-[#213153] w-full p-2">
                  <h1 className="text-white text-2xl font-semibold text-center">
                    Yoga Classes
                  </h1>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-3xl overflow-hidden">
                <img loading="lazy"
                  className="w-full"
                  src="/assets/images/facility/3.webp"
                  alt=""
                />
                <div className="bg-[#213153] w-full p-2">
                  <h1 className="text-white text-2xl font-semibold text-center">
                    Prayer
                  </h1>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-3xl overflow-hidden">
                <img loading="lazy"
                  className="w-full"
                  src="/assets/images/facility/1.webp"
                  alt=""
                />
                <div className="bg-[#213153] w-full p-2">
                  <h1 className="text-white text-2xl font-semibold text-center">
                    Kids Space
                  </h1>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-3xl overflow-hidden">
                <img loading="lazy"
                  className="w-full"
                  src="/assets/images/facility/4.webp"
                  alt=""
                />
                <div className="bg-[#213153] w-full p-2">
                  <h1 className="text-white text-2xl font-semibold text-center">
                    Computer Lab
                  </h1>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-3xl overflow-hidden">
                <img loading="lazy"
                  className="w-full"
                  src="/assets/images/facility/5.webp"
                  alt=""
                />
                <div className="bg-[#213153] w-full p-2">
                  <h1 className="text-white text-2xl font-semibold text-center">
                    Digital Classrooms
                  </h1>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}

export default Accord;
