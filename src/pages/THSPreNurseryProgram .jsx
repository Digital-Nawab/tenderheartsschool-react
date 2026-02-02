import React from "react";
import Layout from "../layout/Layout";
// import AdmissionBanner from "./AdmissionBanner"; // Reusable Admission Banner Component
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import KursiLayout from "./Kursi/KursiLayout";

const THSPreNurseryProgram = () => {
  return (
    <KursiLayout>
      <div className="bg-gray-50 min-h-screen">
        {/* Admission Banner at the Top */}

        {/* Header Section */}
        <header data-aos="fade-down" className="bg-[#a51c30] text-white py-12 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">
            THS – Pre-Nursery Program
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            A nurturing start for young minds to explore, learn, and grow.
          </p>
        </header>

        {/* Main Content */}
        <main className="py-12 px-6 md:px-16">
          {/* 360 Degree Holistic Development */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              360 Degree Holistic Development
            </h2>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed text-lg mb-6">
              Our Pre-Nursery program offers a safe, nurturing, and stimulating
              environment for young learners to explore, learn, and grow
              happily.
            </p>
            <h3 className="text-xl font-semibold text-[#a51c30] mb-4">
              World-Class Curriculum
            </h3>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed mb-4">
              At Tender Hearts School, we offer a comprehensive curriculum that
              blends the best of national and international practices, aligned
              with CBSE standards. Our unique three-in-one methodology, centered
              on Problem-Based Learning, sets us apart. Additionally, our
              partnership with the Global Schools Alliance provides enriching
              cross-cultural experiences.
            </p>
            <ul className="list-disc pl-6 text-[#2f2f2f] font-semibold space-y-3">
              <li>CBSE alignment</li>
              <li>Problem-Based Learning Approach</li>
              <li>Global Curriculum Alliance for cross-cultural experiences</li>
              <li>Three-in-one methodology for comprehensive learning</li>
            </ul>
          </section>

          {/* Child-Centered Philosophy */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-6">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              Child-Centered Philosophy
            </h2>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed mb-4">
              At Tender Hearts School, every child is a unique individual,
              deserving of a personalized learning approach that nurtures their
              distinct strengths, interests, and learning style.
            </p>
            <ul className="list-disc pl-6 text-[#2f2f2f] font-semibold space-y-3">
              <li>
                <strong>Activity-Based Learning:</strong> Hands-on activities
                that foster curiosity, creativity, and critical thinking.
              </li>
              <li>
                <strong>Holistic Development:</strong> Comprehensive growth
                encompassing cognitive, physical, social, and emotional
                development.
              </li>
              <li>
                <strong>Positive Reinforcement:</strong> Building confidence,
                self-esteem, and a love for learning through encouragement and
                praise.
              </li>
            </ul>
          </section>

          <div data-aos="fade-down" className="max-w-5xl mx-auto mb-8 flex lg:flex-row flex-col gap-4">
            <div>
              <img loading="lazy" src="/assets/images/class/pre Nursey 1.webp" alt="" />
            </div>
            <div>
              <img loading="lazy" src="/assets/images/class/pre Nursey 2.webp" alt="" />
            </div>
            <div>
              <img loading="lazy" src="/assets/images/class/pre Nursey 3.webp" alt="" />
            </div>
          </div>

          {/* Pre-Nursery Curriculum */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              Pre-Nursery Curriculum (Ages 2-3)
            </h2>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed mb-4">
              Our Pre-Nursery program focuses on play-based learning and
              exploration to meet the unique needs of 2-3 year olds.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ul className="list-disc pl-6 text-[#2f2f2f] font-semibold space-y-3">
                <li>
                  <strong>Language & Communication:</strong> Storytelling,
                  songs, and conversations.
                </li>
                <li>
                  <strong>Motor Skills Development:</strong> Drawing, building
                  blocks, and outdoor play.
                </li>
                <li>
                  <strong>Sensory Integration:</strong> Activities like sensory
                  bins and finger painting.
                </li>
                <li>
                  <strong>Social & Emotional Skills:</strong> Group activities
                  and role-playing.
                </li>
              </ul>
              <ul className="list-disc pl-6 text-[#2f2f2f] font-semibold space-y-3">
                <li>
                  <strong>Creative Expression:</strong> Art, music, dance, and
                  imaginative play.
                </li>
                <li>
                  <strong>Numeracy:</strong> Basic math concepts through fun
                  activities.
                </li>
                <li>
                  <strong>Physical Development:</strong> Yoga, movement, and
                  outdoor play.
                </li>
              </ul>
            </div>
          </section>

          {/* State-of-the-Art Facilities */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              State-of-the-Art Facilities
            </h2>
            <div className="grid grid-cols-5 gap-4 items-center">
              <ul className="list-disc col-span-5 lg:col-span-3 pl-6 text-[#2f2f2f] font-semibold space-y-3">
                <li>
                  <strong>Safe and Secure Environment:</strong> Child-friendly
                  furniture and secure premises.
                </li>
                <li>
                  <strong>Outdoor Play Area:</strong> Spacious play structures
                  for exploration and socialization.
                </li>
                <li>
                  <strong>Bright and Cheerful Classrooms:</strong> Well-lit,
                  inviting spaces for learning and growth.
                </li>
              </ul>
              <div className="col-span-5 lg:col-span-2 ">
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
                      spaceBetween: 0,
                    },
                    768: {
                      slidesPerView: 1,
                      spaceBetween: 0,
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
                    <img loading="lazy" src="/assets/images/pre/Pre-Nursery2.webp" alt="" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img loading="lazy" src="/assets/images/pre/Pre-Nursery1.webp" alt="" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img loading="lazy" src="/assets/images/pre/Pre-Nursery3.webp" alt="" />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </section>
        </main>
        {/* Admission Banner at the Bottom */}
      </div>
    </KursiLayout>
  );
};

export default THSPreNurseryProgram;
