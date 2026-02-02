import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import Button from "../utils/Button";
import Form from "../utils/Form";

function Tour() {
  return (
    <Layout>
      <Banner />
      <section className="container mx-auto my-8 lg:my-[50px]">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="lg:p-0 p-2">
              <h2 className="text-3xl  xl:text-4xl font-['lora'] font-semibold mb-2  capitalize ">
                Discover Tender hearts School Firsthand
              </h2>
              <h1 className="text-lg lg:text-xl text-gray-800 mt-4">
                At Tender Hearts School, we believe that seeing is believing.
                Our regular school tours offer prospective families the perfect
                opportunity to experience our vibrant community firsthand. Walk
                through our campus, explore our state-of-the-art facilities, and
                discover what makes our school a truly exceptional place where
                students flourish.
              </h1>
              <h2 className="text-lg lg:text-xl text-gray-800 mt-4">
                To arrange your personalised school tour, kindly complete the
                form below, and a member of our Admissions team will contact you
                to schedule to a convenient date and time.
              </h2>
            </div>
            <div>
              <Form />
            </div>
          </div>
          <div className="hidden lg:flex items-start justify-center">
            <img
              loading="lazy"
              className="rounded-xl shadow"
              src="/assets/images/school.webp"
              alt=""
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Tour;
