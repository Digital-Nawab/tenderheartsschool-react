import React from "react";
import Layout from "../layout/Layout";
import { NavLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import KursiLayout from "./Kursi/KursiLayout";

const THSNurseryProgram = () => {
  return (
    <KursiLayout>
      <div className="bg-gray-50 min-h-screen">
        {/* Header Section */}
        <header data-aos="zoom-in" className="bg-[#a51c30] text-white py-12 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">
            THS – Nursery Program
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            A nurturing start for young learners to explore, discover, and grow.
          </p>
        </header>

        {/* Content Section */}
        <main className="py-12 px-6 md:px-16">
          <div className="max-w-5xl mx-auto">
            <h2 data-aos="fade-down" className="text-2xl md:text-4xl font-bold text-[#a51c30] text-center mb-8">
              Why Choose Our Nursery Program?
            </h2>
            <p data-aos="fade-down" className="lg:text-lg text-[#2f2f2f] font-semibold mb-6">
              At THS Schools, our nursery program provides a nurturing
              environment where children can explore, discover, and learn
              comfortably. Our expert learning leaders foster creativity and
              curiosity, guiding our young learners through a stimulating and
              interactive environment.
            </p>
            <div className="flex gap-4">
              <div data-aos="fade-down">
                <img loading="lazy" src="/assets/images/class/Nursey1.webp" alt="" />
              </div>
              <div data-aos="fade-down">
                <img loading="lazy" src="/assets/images/class/Nursey2.webp" alt="" />
              </div>
            </div>
            <p data-aos="fade-down" className="lg:text-lg text-[#2f2f2f] font-semibold mb-6">
              With small class sizes and personalized attention, we help
              children develop essential social, emotional, and academic skills.
              Our play-based approach makes learning fun, tapping into
              children's natural curiosity and setting them up for success in
              primary and secondary school.
            </p>
            <p data-aos="fade-down" className="lg:text-lg text-[#2f2f2f] font-semibold mb-6">
              By sparking a love for learning, we empower our happy learners to
              become confident, enthusiastic, and lifelong learners.
            </p>
          </div>

          {/* Highlights Section */}
          <div data-aos="fade-down" className="mt-12 grid grid-cols-3 gap-4 bg-white shadow-lg rounded-lg p-6 md:p-12 max-w-6xl mx-auto">
            <div className=" lg:p-0 p-2 col-span-3  lg:col-span-2 ">
              <h3 className="text-xl mb-5 lg:mb-[50px] md:text-3xl font-bold text-[#a51c30] ">
                Program Highlights
              </h3>

              <ul className="list-disc pl-6 text-gray-700 space-y-4">
                <li className="lg:text-lg text-[#2f2f2f] font-semibold">
                  Expert learning leaders dedicated to nurturing young minds.
                </li>
                <li className="lg:text-lg text-[#2f2f2f] font-semibold">
                  Stimulating and interactive environment designed for
                  discovery.
                </li>
                <li className="lg:text-lg text-[#2f2f2f] font-semibold">
                  Small class sizes ensuring personalized attention.
                </li>
                <li className="lg:text-lg text-[#2f2f2f] font-semibold">
                  Play-based learning approach to make learning fun and
                  engaging.
                </li>
                <li className="lg:text-lg text-[#2f2f2f] font-semibold">
                  Development of essential social, emotional, and academic
                  skills.
                </li>
              </ul>
            </div>
            <div className="col-span-3 lg:col-span-1">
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
                spaceBetween={0}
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
                    slidesPerView: 1,
                    spaceBetween: 0,
                  },
                  1200: {
                    slidesPerView: 1,
                    spaceBetween: 0,
                  },
                }}
                onSwiper={(swiper) => console.log(swiper)}
              >
                <SwiperSlide>
                  <img loading="lazy" src="/assets/images/nursery/2.webp" alt="" />
                </SwiperSlide>
                <SwiperSlide>
                  <img loading="lazy" src="/assets/images/nursery/1.webp" alt="" />
                </SwiperSlide>
                <SwiperSlide>
                  <img loading="lazy" src="/assets/images/nursery/3.webp" alt="" />
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </main>

        {/* Call to Action Section */}
        <section className="bg-[#a51c30] text-white py-12 px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Enroll Your Child Today!
          </h2>
          <p className="text-lg md:text-xl">
            Let us guide your child’s first steps into a lifelong journey of
            learning and discovery.
          </p>
          <NavLink
            to="/admission"
            className="mt-6 inline-block bg-white text-[#a51c30] px-6 py-3 rounded-md text-lg font-semibold hover:bg-gray-200 transition"
          >
            Register Now
          </NavLink>
        </section>
      </div>
    </KursiLayout>
  );
};

export default THSNurseryProgram;
