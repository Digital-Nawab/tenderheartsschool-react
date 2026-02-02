import React from "react";
import Bullet from "../../utils/Bullet";

function AboutFeatures() {
  return (
    <div className="h-full">
      <div className="flex justify-start  h-full mt-[100px] ">
        <div className="flex flex-col h-full justify-center items-start p-6 py-8 bg-gray-200 w-fit gap-4">
          <div className="border-l-4 border-red-700 ps-3">
            <h1 className="text-2xl font-['lora']  ">Our Vision</h1>
          </div>
          <div className="flex flex-col gap-3 mt-4">
            <Bullet bullet=" Confident, well mannered, articulate, happy and with high self-esteem." />
            <Bullet bullet=" Academically strong, being able to diagnose his/her own strengths and weaknesses." />
            <Bullet bullet=" Talented and resourceful in many ways." />
            <Bullet bullet=" Fluent in spoken English with a rich vocabulary, proper pronunciation and expression." />
          </div>
        </div>
        <div className="flex flex-col h-full justify-center items-start p-6 py-8 bg-gray-300 w-fit gap-4">
          <div className="border-l-4 border-red-700 ps-3">
            <h1 className="text-2xl font-['lora']  ">Our Values</h1>
          </div>
          <div className="flex flex-col gap-3 mt-4">
            <Bullet bullet=" Confident, well mannered, articulate, happy and with high self-esteem." />
            <Bullet bullet=" Our guiding principle : ‘Every child is unique’" />
            <Bullet bullet=" Our focus: ‘To prepare respectful and responsible global citizens’" />
            <Bullet bullet=" Our belief: ‘To teach is to touch lives forever’" />
          </div>
        </div>
        <div className="flex flex-col  justify-center items-start p-6 py-8 bg-[#213153] w-fit gap-4">
          <div className="border-l-4 border-red-700 ps-3">
            <h1 className="text-2xl text-white font-['lora']  ">Our Mission</h1>
          </div>
          <p className=" text-lg text-white">
            The mission of Tender Hearts School is to provide high quality
            educational opportunities to enable its students to become
            responsible, productive citizens and enthusiastic life long
            learners. T.H.S. through its educational programmes, promotes
            intellectual curiosity and creative expression, values, diversity
            and measures success by one's personal development and contribution
            to the society. At T.H.S, we nurture students to become academically
            excellent, preparing them for today and inspiring them for tomorrow
            by creating a stimulating child-centered environment. We believe in
            continual improvement by dynamic benchmarking thus bringing T.H.S at
            par with the best in education industry.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutFeatures;
