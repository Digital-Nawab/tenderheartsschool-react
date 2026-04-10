import React from "react";
import { Award, Globe, Users, BookOpen, Trophy, Heart } from "lucide-react";

const CertificationSection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 ">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black mb-4">
            Latest Achievement
          </h2>
          <div className="w-24 h-1 bg-[#a51c30] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expanding horizons through international partnerships and cultural
            exchange
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-[#a51c30] p-3 rounded-full">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-blue-900">
                AFS India Partnership
              </h3>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-[#a51c30]">
              <p className="text-gray-700 leading-relaxed mb-4">
                After the successful launch of{" "}
                <strong>Model United Nations (MUN)</strong> in July 2025, THS
                International adds another feather to its cap by joining hands
                with <strong>AFS India</strong>.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                AFS (an international, voluntary, non-profit organization) is
                dedicated to intercultural learning and building bridges between
                cultures to foster a more just and peaceful world. By becoming a
                member, THS International now stands as an active part of this
                global community of students, families, and volunteers.
              </p>

              {/* Opportunities Grid */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 text-[#a51c30] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      International & National
                    </h4>
                    <p className="text-sm text-gray-600">Exchange Programs</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Users className="w-5 h-5 text-[#a51c30] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      Domestic Exchange
                    </h4>
                    <p className="text-sm text-gray-600">Programs</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <BookOpen className="w-5 h-5 text-[#a51c30] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      Study Abroad
                    </h4>
                    <p className="text-sm text-gray-600">Programs</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Trophy className="w-5 h-5 text-[#a51c30] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      Online Competitions
                    </h4>
                    <p className="text-sm text-gray-600">Inter-School Events</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 md:col-span-2">
                  <Heart className="w-5 h-5 text-[#a51c30] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      Community Impact
                    </h4>
                    <p className="text-sm text-gray-600">
                      Internships, Community Service & Scholarships
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 rounded-lg p-4 border border-blue-200">
                <p className="text-gray-700 font-medium">
                  This partnership empowers our students with the skills,
                  exposure, and values needed to make a meaningful difference
                  both nationally and globally.
                </p>
                <p className="text-sm text-[#a51c30] mt-2 font-medium">
                  – AFS Coordinator, THS International
                </p>
              </div>
            </div>
          </div>

          {/* Certificate Image Side */}
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-100 rounded-full opacity-50"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-red-200 rounded-full opacity-30"></div>

            {/* Certificate placeholder */}
            <div className="relative bg-white rounded-lg shadow-2xl p-8 border-4 border-red-100">
              <div className="aspect-[4/3] bg-gradient-to-br from-red-50 to-white rounded border-2 border-dashed border-red-200 flex flex-col items-center justify-center">
                <img className="h-full w-full" src="/logo/CertAFS.jpg" alt="" />
                {/* <Award className="w-16 h-16 text-blue-400 mb-4" />
                <p className="text-[#a51c30] font-semibold text-lg">AFS India Certificate</p>
                <p className="text-gray-500 text-sm mt-2 text-center">
                  Partnership Achievement
                  <br />
                  July 2025
                </p> */}
              </div>

              {/* Certificate shine effect */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-yellow-400 rounded-full opacity-20"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 bg-red-400 rounded-full opacity-30"></div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-6 -right-6 bg-[#a51c30] text-white px-4 py-2 rounded-full shadow-lg">
              <span className="font-semibold text-sm">2025</span>
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
};

export default CertificationSection;
