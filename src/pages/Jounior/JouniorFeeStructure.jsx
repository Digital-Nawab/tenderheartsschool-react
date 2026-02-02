import React from "react";

// import Layout from '../layout/Layout'
import JouniorLayout from "./JouniorLayout";
import Banner from "../../utils/Banner";
function JouniorFeeStructure() {
  return (
    <JouniorLayout>
      {/* <Banner
        title={"Prospectus"}
        subtext={
          "College is where you are shaped according to the person you want to be in the future."
        }
      /> */}
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">
            THS Mahanagr Junior Branch Fee Structure
          </h1>
        </div>
        <div className="p-5">
        <h1 className="text-2xl font-['lora'] font-[500] mb-2">
           Class 1st To Class 3rd
          </h1>
          <iframe
            src="/assets/pdf/JuniorFee1.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
        <div className="p-5">
        <h1 className="text-2xl font-['lora'] font-[500] mb-2">
           Class Pre-Nursery To Class Nursery
          </h1>
          <iframe
            src="/assets/pdf/JuniorFee2.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
      </div>
    </JouniorLayout>
  );
}

export default JouniorFeeStructure;
