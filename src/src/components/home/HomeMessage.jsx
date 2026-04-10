import React from "react";
import Button from "../../utils/Button";

function HomeMessage() {
  return (
    <div className="grid grid-cols-3 gap-10">
      <div>
        <img loading="lazy" className="w-full" src="/assets/images/President.webp" alt="" />
      </div>
      <div className="col-span-2">
        <div className="bg-[#0a0d2d] flex flex-col items-center gap-5 h-full justify-center text-white p-5">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl ">Message from the President's Desk</h1>
          </div>
          <div className="flex flex-col items-center ">
            <h1 className="text-xl">Mr. Rishi Khanna</h1>
            <h2>President of Tender Hearts School</h2>
          </div>
          <div className="w-[70%] ">
            <p className="text-center">
              Tender Hearts School believes in building creative and dynamic
              leaders of tomorrow who will lead by example and richly contribute
              to our nation and to the world. We offer a uni...
            </p>
          </div>
          <div>
            <Button title="Read More" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeMessage;
