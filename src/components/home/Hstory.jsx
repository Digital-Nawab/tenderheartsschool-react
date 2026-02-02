import React from "react";
import Button from "../../utils/Button";

function History() {
  return (
    <div className="bg-[#e6e6e6] py-4 lg:py-8 px-3">
      <section className="container mx-auto  my-8 lg:my-[50px]">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div>
              <h2 className="text-3xl  xl:text-4xl font-['lora'] font-semibold text-[#09334e]  mb-2  capitalize ">
                THS Group{" "}
                <span className="text-red-900 font-['lora'] "> Of Schools</span>
              </h2>
              <h1 className="text-lg lg:text-xl text-gray-800 mt-4">
                The School is unwavering in its commitment to fostering the
                holistic development of its students, preparing them to navigate
                thechallenges of an ever-evolving world.
              </h1>
              <h2 className="text-lg lg:text-xl text-gray-800 mt-4">
                All Branches of THS are equipped with a state-of-the-art
                infrastructure, a well-stocked library, and a well-equipped
                computer lab.
              </h2>
              <h2 className="text-lg lg:text-xl text-gray-800 mt-4">
                Recently , this dediction to excellence was recognised when the
                school earned{" "}
                <span className="font-semibold ">
                  Top 6th School of Lucknow by Times of India 2024
                </span>{" "}
                and received{" "}
                <span className="font-semibold ">
                  Champion in School Education 2024 by Dainik Jagran.
                </span>
              </h2>
            </div>
            <div className="text-left mt-3 flex justify-start">
              <Button title="Vision and Values" to="/about" />
            </div>
          </div>

          <div className="hidden lg:flex items-start justify-center">
            <img
              loading="lazy"
              className="History-xl"
              src="/assets/images/gallery/7.webp"
              alt=""
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default History;


