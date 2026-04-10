import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";

function FeeStructure() {
  return (
    <Layout>
      <Banner />
      <div className="container mx-auto lg:my-[70px] my-[30px]">
        <div className="flex flex-col items-start gap-10 w-full">
          <div className="flex flex-col mx-1 items-start gap-5 w-full">
            <h1 className="bg-[#213153]  text-white p-2 lg:text-xl rounded font-semibold">FEE STRUCTURE FOR THE ACADEMIC YEAR 2023-24</h1>
            <div className="w-full">
              <iframe
                className="w-full h-[40vh] lg:h-[60vh]"
                src="/assets/pdf/FEE.pdf"
                frameborder="0"
              ></iframe>
            </div>
          </div>
          <div className="flex mx-1 flex-col items-start gap-5 w-full">
            <h1 className="bg-[#a51c30]  text-white p-2 lg:text-xl rounded font-semibold">FEE STRUCTURE FOR THE ACADEMIC YEAR 2023-24</h1>
            <div className="w-full">
              <iframe
                className="w-full h-[40vh] lg:h-[60vh]"
                src="/assets/pdf/FEE2.pdf"
                frameborder="0"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default FeeStructure;
