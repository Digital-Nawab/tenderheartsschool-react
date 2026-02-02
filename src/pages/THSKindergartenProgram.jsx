import React from "react";
// import AdmissionBanner from "./AdmissionBanner"; // Reusable Admission Banner Component
import Layout from "../layout/Layout";
import KursiLayout from "./Kursi/KursiLayout";

const THSKindergartenProgram = () => {
  return (
    <KursiLayout>
      <div className="bg-gray-50 min-h-screen">
        {/* Admission Banner at the Top */}
        {/* <AdmissionBanner /> */}

        {/* Header Section */}
        <header data-aos="fade-down" className="bg-[#213153] text-white py-12 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">
            THS – Kindergarten Program
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Building skills for a lifetime of learning and discovery.
          </p>
        </header>

        {/* Main Content */}
        <main className="py-12 px-6 md:px-16">
          <div data-aos="fade-down" className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-[#213153] text-center mb-8">
              About the Program
            </h2>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed text-lg mb-6">
              Our kindergarten program is specifically designed to help children
              develop essential social, emotional, and problem-solving skills
              that will benefit them throughout their lives. We focus on
              building core cognitive skills and laying the foundation for
              reading, counting, and social interaction.
            </p>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed text-lg mb-6">
              Our Open Space Learning Classrooms and Problem-Based Learning
              approach encourage children to explore, create, and learn through
              hands-on experiences.
            </p>
            <h3 className="text-xl md:text-2xl font-semibold text-[#213153] mt-8 mb-4">
              Learning Approach
            </h3>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed mb-6">
              Our experienced Learning Leaders guide our curious and creative
              kindergarten learners as they seek answers to big questions,
              developing critical thinking and problem-solving skills from an
              early age. This approach connects learning to the real world,
              allowing children to apply their knowledge and skills to everyday
              situations.
            </p>

            <div className="flex lg:flex-row flex-col gap-4">
              <div>
                <img loading="lazy" src="/assets/images/class/Kindergarten 1.webp" alt="" />
              </div>
              <div>
                <img loading="lazy" src="/assets/images/class/Kindergarten 2.webp" alt="" />
              </div>
              <div>
                <img loading="lazy" src="/assets/images/class/Kindergarten 3.webp" alt="" />
              </div>
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-[#213153] mt-8 mb-4">
              Skills We Build
            </h3>
            <ul className="list-disc pl-6 text-[#2f2f2f] font-semibold space-y-4">
              <li>
                Essential life skills, including public speaking and
                presentations.
              </li>
              <li>Critical thinking and problem-solving skills.</li>
              <li>
                Core skills for reading, counting, and social interaction.
              </li>
              <li>Ownership of learning through curiosity and exploration.</li>
              <li>Real-world application of knowledge and skills.</li>
            </ul>
            <p className="text-[#2f2f2f] font-semibold leading-relaxed mt-6">
              By sparking curiosity and encouraging exploration, we help our
              kindergarten learners build a strong foundation for future success
              and develop into confident, creative, and critically thinking
              individuals.
            </p>
          </div>
        </main>

        {/* Admission Banner at the Bottom */}
        {/* <AdmissionBanner /> */}
      </div>
    </KursiLayout>
  );
};

export default THSKindergartenProgram;
