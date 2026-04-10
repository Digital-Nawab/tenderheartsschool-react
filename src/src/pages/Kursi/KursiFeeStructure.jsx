import React from "react";

// import Layout from '../layout/Layout'
import KursiLayout from "./KursiLayout";
import Banner from "../../utils/Banner";
function KursiFeeStructure() {
  return (
    <KursiLayout>
      {/* <Banner
        title={"Prospectus"}
        subtext={
          "College is where you are shaped according to the person you want to be in the future."
        }
      /> */}
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">THS International Branch Fee Structure 2026 -2027</h1>
        </div>
        <div className="p-5">
          <iframe
            src="/assets/pdf/KursiFee2627.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
      </div>
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">THS International Branch Fee Structure 2025 -2026</h1>
        </div>
        <div className="p-5">
          <iframe
            src="/assets/pdf/KursiFee2526.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
      </div>
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">THS International Branch Fee Structure 2024 -2025</h1>
        </div>
        <div className="p-5">
          <iframe
            src="/assets/pdf/KursiFee.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
      </div>
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">THS International Branch Fee Structure 2023-2024</h1>
        </div>
        <div className="p-5">
          <iframe
            src="/assets/pdf/KursiFee2324.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
      </div>
    </KursiLayout>
  );
}

export default KursiFeeStructure;
