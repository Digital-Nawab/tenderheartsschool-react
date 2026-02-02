import React from "react";
import Layout from "../layout/Layout";
import KursiLayout from "./Kursi/KursiLayout";
// import AdmissionBanner from "./AdmissionBanner"; // Reusable Admission Banner Component

const THSSeniorSchoolProgram = () => {
  return (
    <KursiLayout>
      <div className="bg-gray-50 min-h-screen">
        {/* Admission Banner at the Top */}
        {/* <AdmissionBanner /> */}

        {/* Header Section */}
        <header data-aos="fade-down" className="bg-[#a51c30] text-white py-12 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">
            Senior School at THS: Empowering Learners for a Fulfilling Life
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Preparing learners for exams, university life, and beyond with
            academic excellence and real-world experiences.
          </p>
        </header>

        {/* Main Content */}
        <main className="py-12 px-6 md:px-16">
          {/* Academic Preparation Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              Academic Preparation and Self-Discovery
            </h2>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed">
              As learners enter the final stages of their foundational
              education, we prepare them for significant exams and beyond. Our
              Problem-Based Learning approach enables them to explore interests,
              develop self-knowledge, and unlock their potential.
            </p>
          </section>

          {/* Electives and Labs Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              Specialized Courses and Authentic Learning
            </h2>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed mb-4">
              Our experienced Learning Leaders guide learners through a rigorous
              academic program with electives such as:
            </p>
            <ul className="list-disc list-inside text-[#2f2f2f] font-semibold leading-relaxed mb-4">
              <li>Artificial Intelligence</li>
              <li>Data Science</li>
              <li>Robotics</li>
              <li>SEWA (Community Service/Social Awareness)</li>
            </ul>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed">
              Fully equipped labs provide hands-on experiences that deepen
              understanding and foster creativity.
            </p>
          </section>

          {/* Clubs and Competitions Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              Clubs and Competitions
            </h2>
            <div className="grid grid-cols-5 gap-5 items-center">
              <div className="col-span-5 lg:col-span-3">
                <p className="text-[#2f2f2f] text-lg font-semibold leading-relaxed mb-4">
                  Learners can participate in clubs like Youth Parliament and
                  Model United Nations, competing with peers from other schools
                  while gaining global perspectives. Our sports tournaments
                  build teamwork and individual skills, enriching their school
                  experience.
                </p>
              </div>
              <div className="col-span-5 lg:col-span-2">
                <img loading="lazy" src="/assets/images/class/middle/5.webp" alt="" />
              </div>
            </div>
          </section>

          {/* Global Programs Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              Global Programs and Perspectives
            </h2>

            <div className="grid grid-cols-5 gap-5 items-center">
              <div className="col-span-5 lg:col-span-2">
                <img loading="lazy" src="/assets/images/class/middle/6.webp" alt="" />
              </div>
              <div className="col-span-5 lg:col-span-3">
                <p className="text-[#2f2f2f] text-lg font-semibold leading-relaxed">
                  Through our Global Programs, learners connect with peers
                  across the world, embracing diverse cultures and viewpoints.
                  This prepares them for university life and beyond, instilling
                  a sense of social responsibility and academic excellence.
                </p>
              </div>
            </div>
          </section>

          {/* Nurturing Future Leaders Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#a51c30] mb-6">
              Nurturing Future Leaders
            </h2>

            <div className="grid grid-cols-5 gap-5 items-center">
              <div className="col-span-5 lg:col-span-3">
                <p className="text-[#2f2f2f] text-lg font-semibold leading-relaxed">
                  At THS, we empower learners to tackle challenges, contribute
                  to society, and become world changers. Our holistic approach
                  nurtures confidence, compassion, and critical thinking,
                  equipping them to embrace their future with purpose.
                </p>
              </div>
              <div className="col-span-5 lg:col-span-2">
                <img loading="lazy" src="/assets/images/class/middle/7.webp" alt="" />
              </div>
            </div>
          </section>
        </main>

        {/* Admission Banner at the Bottom */}
        {/* <AdmissionBanner /> */}
      </div>
    </KursiLayout>
  );
};

export default THSSeniorSchoolProgram;
