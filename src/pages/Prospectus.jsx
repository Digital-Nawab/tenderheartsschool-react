import React from 'react'
import Banner from '../utils/Banner'
import Layout from '../layout/Layout'
function Prospectus() {
  return (
    <Layout>
         {/* <Banner
        title={"Prospectus"}
        subtext={
          "College is where you are shaped according to the person you want to be in the future."
        }
      /> */}
      <div className="container mx-auto my-10 p-5">
        <div className=" pb-5">
          <h1 className="text-4xl font-['lora'] font-[500]">
            Prospectus
          </h1>
        </div>
        <div className='p-5'>
        <iframe
            src="/assets/pdf/Prospectus.pdf"
            title="Iframe Example"
            style={{ width: "100%", height: 720 }}
            />
        </div>
      </div>
    </Layout>
  )
}

export default Prospectus