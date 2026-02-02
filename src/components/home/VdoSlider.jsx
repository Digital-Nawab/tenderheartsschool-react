import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { NavLink } from "react-router-dom";

function VdoSlider() {
  return (
    <div>
      <div data-aos="fade-down" className="lg:p-0 p-2 my-5 lg:my-[50px]">
        <div className="flex flex-col justify-center items-center ">
          <h1 className="font-['lora'] text-2xl lg:text-4xl font-semibold text-[#2f2f2f]">
            School <span className="font-['lora'] text-[#a51c30]">in Motion</span>
          </h1>
          <p className="">
            {" "}
            Catch the latest school highlights in quick
          </p>
        </div>
      </div>
      <div data-aos="fade-down" className="md:px-[50px]">
        <Swiper
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          speed={3000}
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
              spaceBetween: 0,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 0,
            },
            1200: {
              slidesPerView: 4,
              spaceBetween: 0,
            },
          }}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <NavLink to='https://www.instagram.com/thslucknow/'>
              <div className="video-container p-4">
                <video
                  playsinline
                  src="/assets/images/1.mp4"
                  autoPlay
                  loop
                  muted
                />
              </div>
            </NavLink>
          </SwiperSlide>

          <SwiperSlide>
            <NavLink to='https://www.instagram.com/thslucknow/'>
              <div className="video-container p-4">
                <video
                  playsinline
                  src="/assets/images/3.mp4"
                  autoPlay
                  loop
                  muted
                />
              </div>
            </NavLink>
          </SwiperSlide>
          <SwiperSlide>
            <NavLink to='https://www.instagram.com/thslucknow/'>
              <div className="video-container p-4">
                <video
                  playsinline
                  src="/assets/images/4.mp4"
                  autoPlay
                  loop
                  muted
                />
              </div>
            </NavLink>
          </SwiperSlide>

          <SwiperSlide>
            <NavLink to='https://www.instagram.com/thslucknow/'>
              <div className="video-container p-4">
                <video
                  playsinline
                  src="/assets/images/2.mp4"
                  autoPlay
                  loop
                  muted
                />
              </div>
            </NavLink>
          </SwiperSlide>
          <SwiperSlide>
            <NavLink to='https://www.instagram.com/thslucknow/'>
              <div className="video-container p-4">
                <video
                  playsinline
                  src="/assets/images/5.mp4"
                  autoPlay
                  loop
                  muted
                />
              </div>
            </NavLink>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default VdoSlider;
