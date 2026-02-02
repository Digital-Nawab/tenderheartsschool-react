import React from "react";
import Layout from "../layout/Layout";
import { Card, Input, Textarea, Typography } from "@material-tailwind/react";
import Button from "../utils/Button";
import Banner from "../utils/Banner";
import ContactDetail from "../components/contact/ContactDetail";
import Map from "../components/contact/Map";
import FAQ from "../components/contact/FAQ";

function Contact() {
  return (
    <Layout>
      <Banner
        title={"Contact us"}
        subtext={
          "College is where you are shaped according to the person you want to be in the future."
        }
        img={"/assets/banner/contact.jpg"}
        mob="/assets/banner/contactMob.jpg"
      />
      <section className="flex justify-center lg:my-[100px] my-[50px]">
        <div className="container mx-4">
          <ContactDetail />
        </div>
      </section>
      <section data-aos="fade-down" className="flex justify-center lg:my-[100px] my-[50px] ">
        <div className="container mx-4">
          <Map />
        </div>
      </section>
      <section className="flex justify-center mt-[100px] bg-gray-300">
        <div className="container mx-4">
          {/* <FAQ /> */}
        </div>
      </section>
    </Layout>
  );
}

export default Contact;
