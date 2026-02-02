import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { SiComma } from "react-icons/si";

function Testimonial() {
  return (
    <div className="my-[50px]">
      <div className=" lg:p-0 p-2    mb-[50px]">
        <div className="flex flex-col justify-center items-center  gap-4">
          <h3 className="text-3xl lg:text-4xl lg:text-left capitalize text-center font-['lora'] font-semibold">
            what our Parent's Says
          </h3>
          <p className="w-full px-5 lg:w-1/2 text-center text-[#213153]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          </p>
        </div>
      </div>
      <div>
        <Swiper
          loop={true}
          autoplay={{
            delay: 6500,
            disableOnInteraction: false,
          }}
          speed={4000}
          navigation={true}
          pagination={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
          spaceBetween={0}
          // centeredSlides={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 0,
            },
            768: {
              slidesPerView: 1,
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
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <div className="testimonial">
              {/* <h3 className="title">Web Design</h3> */}
              <p className="description">
                We are incredibly blessed to have our son Ankit attend the
                Tender Hearts School. As soon as he enters the school each day
                he is greeted by a friendly, engaging and nurturing educational
                environment.
              </p>
              <div className="testimonial-content flex items-start justify-between mt-3">
                <div className="flex items-center gap-2">
                  <div className="pic">
                    <img loading="lazy"
                      src="https://tenderheartsschool.in/thskursiroad/images/testimonial/testimonial1.webp"
                      alt
                    />
                  </div>
                  <div className="content">
                    <h4 className="name">Mrs. Tanvi Singh </h4>
                    <span className="post">House Wife</span>
                    <ul className="rating">
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                    </ul>
                  </div>
                </div>

                <div className="flex  text-4xl text-[#213153] mr-8">
                  <SiComma />
                  <SiComma />
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="testimonial">
              {/* <h3 className="title">Web Design</h3> */}
              <p className="description">
                We are incredibly blessed to have our son Ankit attend the
                Tender Hearts School. As soon as he enters the school each day
                he is greeted by a friendly, engaging and nurturing educational
                environment.
              </p>
              <div className="testimonial-content flex items-start justify-between mt-3">
                <div className="flex items-center gap-2">
                  <div className="pic">
                    <img loading="lazy"
                      src="https://tenderheartsschool.in/thskursiroad/images/testimonial/testimonial1.webp"
                      alt
                    />
                  </div>
                  <div className="content">
                    <h4 className="name">Mrs. Tanvi Singh </h4>
                    <span className="post">House Wife</span>
                    <ul className="rating">
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                    </ul>
                  </div>
                </div>

                <div className="flex  text-4xl text-[#213153] mr-8">
                  <SiComma />
                  <SiComma />
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="testimonial">
              {/* <h3 className="title">Web Design</h3> */}
              <p className="description">
                We are incredibly blessed to have our son Ankit attend the
                Tender Hearts School. As soon as he enters the school each day
                he is greeted by a friendly, engaging and nurturing educational
                environment.
              </p>
              <div className="testimonial-content flex items-start justify-between mt-3">
                <div className="flex items-center gap-2">
                  <div className="pic">
                    <img loading="lazy"
                      src="https://tenderheartsschool.in/thskursiroad/images/testimonial/testimonial1.webp"
                      alt
                    />
                  </div>
                  <div className="content">
                    <h4 className="name">Mrs. Tanvi Singh </h4>
                    <span className="post">House Wife</span>
                    <ul className="rating">
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                    </ul>
                  </div>
                </div>

                <div className="flex  text-4xl text-[#213153] mr-8">
                  <SiComma />
                  <SiComma />
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="testimonial">
              {/* <h3 className="title">Web Design</h3> */}
              <p className="description">
                We are incredibly blessed to have our son Ankit attend the
                Tender Hearts School. As soon as he enters the school each day
                he is greeted by a friendly, engaging and nurturing educational
                environment.
              </p>
              <div className="testimonial-content flex items-start justify-between mt-3">
                <div className="flex items-center gap-2">
                  <div className="pic">
                    <img loading="lazy"
                      src="https://tenderheartsschool.in/thskursiroad/images/testimonial/testimonial1.webp"
                      alt
                    />
                  </div>
                  <div className="content">
                    <h4 className="name">Mrs. Tanvi Singh </h4>
                    <span className="post">House Wife</span>
                    <ul className="rating">
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                      <li className="fa fa-star" />
                    </ul>
                  </div>
                </div>

                <div className="flex  text-4xl text-[#213153] mr-8">
                  <SiComma />
                  <SiComma />
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default Testimonial;
