import React from "react";
import Button from "../../utils/Button";

function Rounded() {
  return (
    <div className="bg-[#f7f7f7] py-4 lg:py-8 px-2">
      <section className="container mx-auto  my-8 lg:my-[50px]">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div>
              <h2 className="text-3xl  xl:text-4xl font-['lora'] font-semibold text-[#09334e]  mb-2  capitalize ">
                Preparing Students for{" "}
                <span className="text-red-900 font-['lora'] ">
                  {" "}
                  Every Challenge
                </span>
              </h2>
              <h1 className="text-lg lg:text-xl text-gray-800 mt-4">
                At  Tender Hearts School, we shape students to excel in all aspects of
                life, ensuring they are ready to face every future challenge
                with confidence.
              </h1>
              <h2 className="text-lg lg:text-xl text-gray-800 mt-4">
                <span className="font-bold text-[#09334e]">Rounded : </span> Culturally
                attuned, socially conscious global citizens who are both
                environmentally aware and technologically adept.
              </h2>
              <h2 className="text-lg lg:text-xl text-gray-800 mt-4">
                <span className="font-bold text-[#09334e] ">Grounded : </span>{" "}
                Self-motivated, critical thinkers who are emotionally resilient,
                healthy, and happy.
              </h2>
              <h2 className="text-lg lg:text-xl text-gray-800 mt-4">
                <span className="font-bold text-[#09334e] ">Unbounded : </span> Courageous,
                confident, and intellectually curious leaders who seek
                opportunity and find achievement.
              </h2>
            </div>
            <div className="text-left mt-3 flex justify-start">
              <Button title="Vision and Values" to="/about" />
            </div>
          </div>

          <div className="hidden lg:flex items-start justify-center">
            <img loading="lazy"
              className="rounded-xl"
              src="/assets/images/his.png"
              alt=""
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Rounded;
