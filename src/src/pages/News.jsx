import React from "react";
import Layout from "../layout/Layout";

const News = () => {
  return (
    <>
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <h3 className="lg:text-center text-2xl md:text-3xl font-bold mb-6">
            THS International Shines at LCMUN 2025 with Stellar Student
            Delegation
          </h3>
          <p className=" lg:text-lg  text-gray-900 font-semibold mb-4 lg:text-center">
            We are proud to share that students from Grades 9 to 12 of THS
            International, Kursi Road participated in the LCMUN 2025 (Loreto
            Convent Model United Nations) and brought home accolades for their
            outstanding performance in research, diplomacy, and public speaking.
            Representing the school with passion and dedication, our 23 student
            delegates engaged in thought-provoking discussions on global issues,
            demonstrated exemplary leadership, and made the THS community proud.
            This enriching two-day conference saw the participation of 400
            delegates from 20 schools, offering a platform for young minds to
            broaden their understanding of international affairs and sharpen
            their confidence and communication skills. Kudos to our THS
            Delegation for their inspiring achievement!
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">
            <div>
              <img src="/assets/images/news2.jpg" alt="" />
            </div>
            <div>
              <img
                src="/assets/images/news1.jpg"
                alt="CBSE Result 2025"
                className="w-full h-auto max-w-5xl  mx-auto rounded shadow-md object-contain"
              />
            </div>

            <div>
              <img src="/assets/images/news3.jpg" alt="" />
            </div>
          </div>

          {/* Display image (responsive) */}
        </div>
      </Layout>
    </>
  );
};

export default News;
