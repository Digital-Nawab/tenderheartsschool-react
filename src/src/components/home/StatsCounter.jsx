import React, { useState, useEffect } from "react";
import { FaChalkboardTeacher, FaSchool } from "react-icons/fa";
import { GiTeamUpgrade } from "react-icons/gi";
import { IoMdTime } from "react-icons/io";

const useCounter = (start, end, duration) => {
  const [count, setCount] = useState(start);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [start, end, duration]);
  return count;
};

const StatsCounter = () => {
  const count1 = useCounter(0, 40, 2000); // Animate from 0 to 32 in 2 seconds
  const count2 = useCounter(0, 4, 2000); // Animate from 0 to 99 in 2 seconds
  const count3 = useCounter(0, 150, 2000); // Animate from 0 to 87 in 2 seconds
  const count4 = useCounter(0, 500, 2000); // Animate from 0 to 1.5M in 2 seconds

  return (
    <>
      <div className="lg:block hidden ">
        <div
          data-aos="fade-down"
          className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 lg:gap-3 justify-between"
        >
          {/* Counter 1 */}
          <div className="text-center grid grid-cols-3 gap-8 bg-[#a51c30]  px-4 py-5  ">
            <div className="text-4xl text-white">#{count1}</div>
            <div className=" col-span-2">
              <p className="text-xl text-white text-center  font-semibold font-['lora']  ">
                Years of Academic Excellence
              </p>
            </div>
          </div>
          <div className="text-center grid grid-cols-3 gap-8 bg-[#213153]  px-4 py-5  ">
            <div className="text-4xl text-white">#{count2}</div>
            <div className=" col-span-2">
              <p className="text-xl text-white text-center  font-semibold font-['lora']  ">
                Branches in Lucknow
              </p>
            </div>
          </div>
          <div className="text-center grid grid-cols-3 gap-8 bg-[#a51c30]  px-4 py-5  ">
            <div className="text-4xl text-white">{count3}+</div>
            <div className="w-full col-span-2">
              <p className=" text-xl text-white text-center  font-semibold font-['lora']  ">
                Eminent Teachers
              </p>
            </div>
          </div>
          <div className="text-center grid grid-cols-3 gap-8 bg-[#213153]  px-4 py-5  ">
            <div className="text-4xl text-white">{count4}+</div>
            <div className="w-full col-span-2">
              <p className="text-xl w-full text-white text-center  font-semibold font-['lora']  ">
                Students scored 90+ Percentile
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="block lg:hidden ">
        <div data-aos="fade-down" className=" flex flex-col gap-5">
          {/* Counter 1 */}
          <div className="text-center grid grid-cols-3 gap-6  px-4 py-2 border-b-2 border-dashed border-[#213153]/40  ">
            <div className="text-4xl font-bold text-[#213153]">#{count1}</div>
            <div className=" col-span-2">
              <p className="text-xl text-black text-start  font-semibold font-['lora']  ">
                Years of Academic Excellence
              </p>
            </div>
          </div>
          <div className="text-center grid grid-cols-3 gap-6  px-4 py-2 border-b-2 border-dashed border-[#213153]/40  ">
            <div className="text-4xl font-bold text-[#213153]">#{count2}</div>
            <div className=" col-span-2">
              <p className="text-xl text-black text-start  font-semibold font-['lora']">
                Branches in Lucknow
              </p>
            </div>
          </div>
          <div className="text-center grid grid-cols-3 gap-6  px-4 py-2 border-b-2 border-dashed border-[#213153]/40  ">
            <div className="text-4xl font-bold text-[#213153]">{count3}+</div>
            <div className=" col-span-2">
              <p className="text-xl text-black text-start  font-semibold font-['lora'] ">
                Eminent Teachers
              </p>
            </div>
          </div>
          <div className="text-center grid grid-cols-3 gap-6  px-4 py-2    ">
            <div className="text-4xl font-bold text-[#213153]">{count4}+</div>
            <div className=" col-span-2">
              <p className="text-xl text-black text-start  font-semibold font-['lora']">
                Students scored 90+ Percentile
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StatsCounter;
