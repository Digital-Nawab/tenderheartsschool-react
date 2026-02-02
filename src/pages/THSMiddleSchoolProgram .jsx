import React from "react";
import Layout from "../layout/Layout";
import KursiLayout from "./Kursi/KursiLayout";
// import AdmissionBanner from "./AdmissionBanner"; // Reusable Admission Banner Component

const THSMiddleSchoolProgram = () => {
  return (
    <KursiLayout>
      <div className="bg-gray-50 min-h-screen">
        {/* Admission Banner at the Top */}
        {/* <AdmissionBanner /> */}

        {/* Header Section */}
        <header data-aos="fade-down" className="bg-[#213153] text-white py-12 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">
            THS – Middle School: Explore, Learn, Grow
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Building bridges to success through critical thinking and real-world
            problem-solving.
          </p>
        </header>

        {/* Main Content */}
        <main className="py-12 px-6 md:px-16">
          {/* Overview Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#213153] mb-6">
              Transformative Journey in Middle School
            </h2>
            <div className="grid grid-cols-5 gap-5 items-center">
              <p className="text[#2f2f2f] font-semibold col-span-5 lg:col-span-3 leading-relaxed text-lg">
                MIDDLE SCHOOL at THS is a transformative journey that bridges
                childhood and adolescence. Students discover their strengths,
                interests, and passions as they grow more independent. They are
                equipped with critical thinking and problem-solving skills to
                thrive in an ever-changing world.
              </p>
              <div className="col-span-5 lg:col-span-2">
                <img loading="lazy" src="/assets/images/class/middle/3.webp" alt="" />
              </div>
            </div>
          </section>

          {/* Real-World Problem Solving Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#213153] mb-6">
              Real-World Problem Solving
            </h2>
            <div className="grid grid-cols-5 gap-5 items-center">
              <div className="col-span-5 lg:col-span-2">
                <img loading="lazy" src="/assets/images/class/middle/1.webp" alt="" />
              </div>
              <div className="col-span-5 lg:col-span-3">
                <p className="text[#2f2f2f] text-lg font-semibold leading-relaxed mb-4">
                  Our middle school program builds upon the foundational skills
                  established in primary school, presenting students with
                  increasingly complex, real-world challenges. These big-picture
                  problems – such as air quality, global warming, and economic
                  inequalities – require collaboration, creativity, and
                  perseverance.
                </p>
                <p className="text[#2f2f2f] text-lg font-semibold leading-relaxed">
                  Students work in teams to address these issues, developing
                  essential teamwork skills and learning to approach problems
                  from multiple angles.
                </p>
              </div>
            </div>
          </section>

          {/* Project-Based Learning Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#213153] mb-6">
              Project-Based Learning
            </h2>

            <div className="grid grid-cols-5 gap-5 items-center">
              <div className="col-span-5 lg:col-span-3">
                <p className="text[#2f2f2f] text-lg font-semibold leading-relaxed mb-4">
                  Through project-based learning, students delve into real-world
                  topics, applying research skills and existing knowledge to
                  identify solutions. This interdisciplinary approach integrates
                  math, science, social studies, languages, and more, enabling
                  students to develop a deeper understanding of each subject.
                </p>
                <p className="text[#2f2f2f] text-lg font-semibold leading-relaxed">
                  The final projects showcase their solutions, often
                  incorporating music, art, and drama to convey their message.
                </p>
              </div>
              <div className="col-span-5 lg:col-span-2">
                <img loading="lazy" src="/assets/images/class/middle/4.webp" alt="" />
              </div>
            </div>
          </section>

          {/* Empowered Learners Section */}
          <section data-aos="fade-down" className="max-w-5xl mx-auto mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#213153] mb-6">
              Empowered Learners
            </h2>
            <div className="grid grid-cols-5 gap-5 items-center">
              <div className="col-span-5 lg:col-span-2">
                <img loading="lazy" src="/assets/images/class/middle/2.webp" alt="" />
              </div>
              <div className="col-span-5 lg:col-span-3">
                <p className="text[#2f2f2f] text-lg font-semibold leading-relaxed">
                  By tackling real-world problems, our middle school students
                  become empowered learners, equipped with the skills,
                  knowledge, and confidence to make a positive impact in the
                  world.
                </p>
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

export default THSMiddleSchoolProgram;
