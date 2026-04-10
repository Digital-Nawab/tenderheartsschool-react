import React, { useState, useEffect } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

function Slider() {
  const [isLoading, setIsLoading] = useState(true);
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    // Fetch slider data using Axios
    axios
      .get("https://ths.digitalnawab.com/api/slider")
      .then((response) => {
        setSlides(response.data); // Store the API response in state

        // Preload images for both slider_image and mobile_image
        const imagePromises = response.data.flatMap((slide) => [
          new Promise((resolve) => {
            const img = new Image();
            img.src = slide.slider_image;
            img.onload = resolve;
            img.onerror = resolve;
          }),
          new Promise((resolve) => {
            const img = new Image();
            img.src = slide.mobile_image;
            img.onload = resolve;
            img.onerror = resolve;
          }),
        ]);

        Promise.all(imagePromises).then(() => setIsLoading(false));
      })
      .catch((error) => {
        console.error("Error fetching slider data:", error);
        setIsLoading(false); // Stop loading even if there's an error
      });
  }, []);

  return (
    <div data-aos="zoom-in" className="overflow-hidden">
      {/* Desktop Slider */}
      <div className="lg:block hidden">
        <section>
          {isLoading ? (
            <div className="h-[90vh] w-full animate-pulse bg-gray-300"></div>
          ) : (
            <Swiper
              loop={true}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              speed={2500}
              pagination={true}
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={0}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 1 },
                1024: { slidesPerView: 1 },
                1200: { slidesPerView: 1 },
              }}
            >
              {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div>
                    <img
                      className="h-full object-cover"
                      src={`https://ths.digitalnawab.com/${slide.slider_image}`}
                      alt={slide.alt_text}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </section>
      </div>

      {/* Mobile Slider */}
      <div className="block lg:hidden">
        <section>
          {isLoading ? (
            <div className="h-[55vh] w-full animate-pulse bg-gray-300"></div>
          ) : (
            <Swiper
              loop={true}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              speed={2500}
              pagination={true}
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={0}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 1 },
                1024: { slidesPerView: 1 },
                1200: { slidesPerView: 1 },
              }}
            >
              {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div>
                    <img
                      className="h-[55vh] w-full object-cover"
                      src={`https://ths.digitalnawab.com/${slide.mobile_image}`}
                      // src={slide.mobile_image}
                      alt={slide.alt_text}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </section>
      </div>
    </div>
  );
}

export default Slider;