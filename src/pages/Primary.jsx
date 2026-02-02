import React from "react";
import Layout from "../layout/Layout";
import { NavLink } from "react-router-dom";
import KursiLayout from "./Kursi/KursiLayout";

const Primary = () => {
  return (
    <KursiLayout>
      <div className="bg-gray-50 min-h-screen">
        {/* Header */}
        <header data-aos="fade-down" className="bg-[#213153] text-white py-12 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">
            THS – Learning Program
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            A nurturing start for young learners to explore, discover, and grow.
          </p>
        </header>
        {/* Main Content */}
        <main data-aos="fade-down" className="py-12 px-6 md:px-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-[#213153] text-center mb-8">
              Our Learning Philosophy
            </h2>
            <p className="lg:text-lg text-[#2f2f2f] font-semibold">
              In our vibrant learning community, we foster emotional, social,
              and personal growth, laying the foundation for a lifelong love of
              learning. Our dedicated team and innovative approach empower
              learners to:
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-3 lg:col-span-2">
                <ul className="list-disc pl-8 mt-4 text-gray-600 space-y-2">
                  <li className="lg:text-md text-[#2f2f2f] font-semibold">
                    Become confident readers and develop a strong foundation in
                    mathematics and science.
                  </li>
                  <li className="lg:text-md text-[#2f2f2f] font-semibold">
                    Explore the world with curiosity and inquisitiveness.
                  </li>
                  <li className="lg:text-md text-[#2f2f2f] font-semibold">
                    Develop self-awareness, self-confidence, and collaboration
                    skills through peer learning.
                  </li>
                  <li className="lg:text-md text-[#2f2f2f] font-semibold">
                    Identify and nurture individual strengths and interests.
                  </li>
                  <li className="lg:text-md text-[#2f2f2f] font-semibold">
                    Set goals and support personalized learning through
                    self-reflection and partnerships with parents.
                  </li>
                </ul>
              </div>
              <div className="flex items-center col-span-3 lg:col-span-1">
                <img loading="lazy" src="/assets/images/Primary.webp" alt="" />
              </div>
            </div>

            <h3 className="text-xl md:text-2xl font-semibold text-[#213153] mt-8">
              Our Dynamic Curriculum
            </h3>
            <p className="lg:text-lg text-[#2f2f2f] font-semibold mt-4">
              Our dynamic curriculum is locally developed, aligned with CBSE
              standards, and enriched by global perspectives. We teach subjects
              in an interdisciplinary manner, encouraging learners to explore
              real-world topics and develop research skills, critical thinking,
              and creativity.
            </p>
            <p className="lg:text-lg text-[#2f2f2f] font-semibold mt-4">
              Through project-based learning, learners showcase their
              understanding and creativity, incorporating multiple skills and
              creative expressions like music, art, and drama. Our immersive
              learning environment makes learning fun and engaging, setting the
              stage for a lifelong journey of discovery and growth.
            </p>
          </div>
        </main>

        {/* Footer */}
        <footer data-aos="fade-down" className="bg-[#a51c30] text-white py-12 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">
            Admissions Open 2025-2026
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            In our vibrant learning community, we foster emotional, social, and
            personal growth, laying the foundation for a lifelong love of
            learning.
          </p>
          <NavLink
            to="/admission"
            className="mt-6 inline-block bg-white text-[#a51c30] px-6 py-3 rounded-md text-lg font-semibold hover:bg-gray-200 transition"
          >
            Click Here to Register
          </NavLink>
        </footer>
      </div>
    </KursiLayout>
  );
};

export default Primary;
