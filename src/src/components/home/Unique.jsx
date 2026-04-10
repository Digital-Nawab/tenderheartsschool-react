import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Heading from "../../utils/Heading";
import Button from "../../utils/Button";
import { NavLink } from "react-router-dom";

function Unique() {
  return (
    <div>
      <div>
        <div className=" lg:p-0 p-2    lg:mb-[30px]">
          <div className="flex flex-col gap-2 justify-center items-center  ">
            <h1 className="font-['lora']  text-3xl lg:text-4xl font-semibold text-black">
              Explore Our{" "}
              <span className="font-['lora'] text-[#a51c30]">Campuses</span>
            </h1>
            <p className="text-gray-900 text-center text-sm font-semibold ">
              Each campus offers a distinct, premium learning environment,
              designed to inspire and challenge young minds.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3">
        <Swiper
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          speed={2500}
          // navigation={true}
          pagination={false}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
          spaceBetween={10}
          // centeredSlides={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            1024: {
              slidesPerView: 2,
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
            <NavLink to="/mahanagar-junior-branch">
              <div className="relative shadow-lg w-full border-b-4 border-blue-gray-700 rounded-lg overflow-hidden transition-transform duration-300 transform group">
                <div className="py-4 w-full bg-[#213153]">
                  <h1 className="text-2xl 3xl:text-3xl font-semibold text-center  text-white ">
                    Mahanagar (Junior) Branch
                  </h1>
                </div>
                <div className="relative">
                  <img
                    loading="lazy"
                    className="w-full h-full object-cover"
                    src="/assets/images/Jrbranch.webp"
                    alt="image not found"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:opacity-100 group-hover:translate-y-0 translate-y-full transition-all duration-700 ease-in-out flex items-center justify-center">
                    <p className="text-white font-bold text-lg sm:text-xl text-center tracking-wide drop-shadow-lg">
                      The Mahanagar (Junior) branch incorporates grades Pre-Nur
                      to Class 3rd, when students are typically aged between 5-
                      8 years.
                    </p>
                  </div>
                </div>
              </div>
            </NavLink>
          </SwiperSlide>

          <SwiperSlide>
            <NavLink to="/mahanagar-(senior)-branch">
              <div className="relative shadow-lg w-full border-b-4 border-blue-gray-700 rounded-lg overflow-hidden transition-transform duration-300 transform group">
                <div className="py-4 w-full bg-[#213153]">
                  <h1 className="text-2xl 3xl:text-3xl font-semibold text-center  text-white ">
                    Mahanagar (Senior) Branch
                  </h1>
                </div>
                <div className="relative">
                  <img
                    loading="lazy"
                    className="w-full h-full object-cover"
                    src="/assets/images/sr.webp"
                    alt="image not found"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:opacity-100 group-hover:translate-y-0 translate-y-full transition-all duration-700 ease-in-out flex flex-col items-center justify-center">
                    <p className="text-white font-bold text-lg sm:text-xl text-center tracking-wide drop-shadow-lg">
                      The Mahanagar (Senior) branch incorporates grades 4th to
                      9th, when students are typically aged between 9- 13 years.
                    </p>
                  </div>
                </div>
              </div>
            </NavLink>
          </SwiperSlide>

          <SwiperSlide>
            <NavLink to="/ths-international-kursi-road">
              <div className="relative shadow-lg w-full border-b-4 border-blue-gray-700 rounded-lg overflow-hidden transition-transform duration-300 transform group">
                <div className="py-4 w-full bg-[#213153]">
                  <h1 className="text-2xl 3xl:text-3xl font-semibold text-center  text-white ">
                    THS International (Kursi Road)
                  </h1>
                </div>
                <div className="relative">
                  <img
                    loading="lazy"
                    className="w-full h-full object-cover"
                    src="/assets/images/3.webp"
                    alt="image not found"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:opacity-100 group-hover:translate-y-0 translate-y-full transition-all duration-700 ease-in-out flex items-center justify-center">
                    <p className="text-white font-bold text-lg sm:text-xl text-center tracking-wide drop-shadow-lg">
                      THS International (Kursi Road) branch incorporates grades
                      Pre-Nur to Class 12th, when students are typically aged
                      between 5 to 18 years.
                    </p>
                  </div>
                </div>
              </div>
            </NavLink>
          </SwiperSlide>

          <SwiperSlide>
            <NavLink to="/jankipuram-branch">
              <div className="relative shadow-lg w-full border-b-4 border-blue-gray-700 rounded-lg overflow-hidden transition-transform duration-300 transform group">
                <div className="py-4 w-full bg-[#213153]">
                  <h1 className="text-2xl 3xl:text-3xl font-semibold text-center  text-white ">
                    Jankipuram Branch
                  </h1>
                </div>
                <div className="relative">
                  <img
                    loading="lazy"
                    className="w-full h-full object-cover"
                    src="/assets/images/jkp.webp"
                    alt="image not found"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:opacity-100 group-hover:translate-y-0 translate-y-full transition-all duration-700 ease-in-out flex items-center justify-center">
                    <p className="text-white font-bold text-lg sm:text-xl text-center tracking-wide drop-shadow-lg">
                      The Jankipuram branch incorporates grades Pre-Nur to Class
                      3rd, when students are typically aged between 5- 8 years.
                    </p>
                  </div>
                </div>
              </div>
            </NavLink>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default Unique;
