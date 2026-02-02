import React from "react";

// import Layout from '../layout/Layout'
import SeniorLayout from "./SeniorLayout";
import Banner from "../../utils/Banner";
function SeniorFeeStructure() {
  return (
    <SeniorLayout>
      {/* <Banner
        title={"Prospectus"}
        subtext={
          "College is where you are shaped according to the person you want to be in the future."
        }
      /> */}
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">
            THS Mahanagr Senior Branch Fee Structure
          </h1>
        </div>
        <div className="p-5">
          <iframe
            src="/assets/pdf/senior_fee.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
      </div>
    </SeniorLayout>
  );
}

export default SeniorFeeStructure;
