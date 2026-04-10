import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

// import required modules
import {
  EffectCoverflow,
  Autoplay,
  Navigation,
  Pagination,
} from "swiper/modules";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from "react-icons/fa";

function SlideGallery() {
  return (
    <div>
      <div data-aos="fade-down" className="lg:p-0 p-2 mb-[50px]">
        <div className="flex flex-col justify-center items-center gap-4">
          <h1 className="font-['lora'] text-2xl lg:text-5xl font-semibold text-[#2f2f2f]">
            Our <span className="font-['lora'] text-[#a51c30]">Gallery</span>
          </h1>
          <p className="lg:text-xl">Empowering Minds for a Better Tomorrow</p>
        </div>
      </div>

      <div data-aos="fade-down" className="">
        <Swiper
          loop={true}
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
          }}
          speed={2000}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          effect={"coverflow"}
          //   grabCursor={true}
          centeredSlides={true}
          slidesPerView={2}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 0,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 0,
            },
            1024: {
              slidesPerView: 2,
              spaceBetween: 0,
            },
            1200: {
              slidesPerView: 2,
              spaceBetween: 0,
            },
          }}
          //   pagination={true}
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img loading="lazy" className="w-full" src="/assets/images/kid/8.webp" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow">
              <img loading="lazy" className="w-full" src="/assets/images/kid/2.webp" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow">
              <img loading="lazy" className="w-full" src="/assets/images/kid/3.webp" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow">
              <img loading="lazy" className="w-full" src="/assets/images/kid/4.webp" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow">
              <img loading="lazy" className="w-full" src="/assets/images/kid/5.webp" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow">
              <img loading="lazy" className="w-full" src="/assets/images/kid/6.webp" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow">
              <img loading="lazy" className="w-full" src="/assets/images/kid/7.webp" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-3xl overflow-hidden shadow">
              <img loading="lazy" className="w-full" src="/assets/images/kid/1.webp" alt="" />
            </div>
          </SwiperSlide>
          <div className="flex w-full  justify-between absolute top-[50%] z-50  gap-4 ">
            <div className="swiper-button-prev btn cursor-pointer">
              <FaArrowAltCircleLeft
                fill="#fff"
                size={35}
                className=" font-bold"
              />{" "}
            </div>
            <div className="swiper-button-next btn cursor-pointer">
              <FaArrowAltCircleRight
                fill="#fff"
                size={35}
                className=" font-bold"
              />
            </div>
          </div>
        </Swiper>
      </div>
    </div>
  );
}

export default SlideGallery;
