import React from "react";
import Banner from "../utils/Banner";
import Layout from "../layout/Layout";
function Assessment() {
  return (
    <Layout>
      {/* <Banner
        title={"Assessment Structure"}
        subtext={
          "College is where you are shaped according to the person you want to be in the future."
        }
      /> */}
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">
            Assessment Scheme
          </h1>
        </div>
        <div className="p-5">
          <iframe
            src="/assets/pdf/Assessment.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
          />
        </div>
      </div>
    </Layout>
  );
}

export default Assessment;
