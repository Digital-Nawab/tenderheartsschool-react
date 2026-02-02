import React, { useState, useEffect } from "react";
import axios from "axios";
import JrAbout from "../../components/junior/JrAbout";
import { FaPeopleGroup } from "react-icons/fa6";
import { FaGraduationCap } from "react-icons/fa";
import Button from "../../utils/Button";
import JouniorLayout from "./JouniorLayout";

function JrAboutPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const baseUrl = "https://ths.digitalnawab.com/";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://ths.digitalnawab.com/api/branch-about/ths-international-kursi-road"
        );
        setData(response.data);
      } catch (err) {
        setError("Failed to load data. Please try again later.");
      }
    };
    fetchData();
  }, []);

  if (error) {
    return (
      <JouniorLayout>
        <div className="container mx-auto px-2 py-10">
          <p className="text-red-500 text-center">{error}</p>
        </div>
      </JouniorLayout>
    );
  }

  if (!data) {
    return (
      <JouniorLayout>
        <div className="container mx-auto px-2 py-10">
          <p className="text-gray-700 text-center">Loading...</p>
        </div>
      </JouniorLayout>
    );
  }

  return (
    <JouniorLayout>
      <div
        className="h-[50vh] bg-cover lg:block hidden bg-no-repeat p-0"
        style={{
          backgroundImage: `url('${baseUrl}${data.banner}')`,
        }}
      ></div>
      <div
        className="block lg:hidden h-[50vh] bg-cover bg-no-repeat p-0"
        style={{
          backgroundImage: `url('${baseUrl}${data.mobile_banner}')`,
        }}
      ></div>

      <section className="container mx-auto px-2">
        <div className="lg:my-[70px] my-[50px]">
          <div className="grid lg:grid-cols-2 gap-[40px]">
            <div
              data-aos="fade-down"
              className="flex flex-col items-start justify-center"
            >
              <h1 className="font-['lora'] text-white bg-red-700 px-2 uppercase font-semibold mb-3">
                {data.title}
              </h1>
              <h1 className="font-['lora'] font-semibold w-full text-start text-2xl lg:text-4xl mb-4 text-[#2f2f2f]">
                {data.heading.split(" International")[0]}{" "}
                <span className="font-['lora'] text-2xl lg:text-4xl block w-full text-start text-[#a51c30]">
                  {data.subheading}
                </span>
              </h1>
              <div
                className="text-md lg:text-lg font-semibold text-gray-900"
                dangerouslySetInnerHTML={{ __html: data.description }}
              />
            </div>
            <div data-aos="fade-down" className="flex items-center h-full">
              <div className="homeAbout_img relative h-fit w-full">
                <img
                  loading="lazy"
                  src={`${baseUrl}${data.image}`}
                  alt="Campus Image"
                  className="w-full h-auto object-cover rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-2">
        <div
          className="text-md lg:text-lg font-semibold text-gray-900"
          dangerouslySetInnerHTML={{ __html: data.long_description }}
        />
      </section>

      <section className="container mx-auto px-2">
        <div
          data-aos="fade-down"
          className="flex flex-col items-start gap-5 p-5"
        >
          <div className="grid grid-cols-5 gap-2">
            <div className="flex items-center justify-center">
              <div className="bg-[#a51c30] flex justify-center rounded-full p-2">
                <FaGraduationCap size={40} fill="white" />
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-3">
              <h1 className="font-['lora'] text-4xl lg:text-5xl text-[#2f2f2f]">
                Our <span className="font-['lora'] text-[#a51c30]">Vision</span>
              </h1>
              <div
                className="text-md lg:text-lg font-semibold text-gray-900"
                dangerouslySetInnerHTML={{ __html: data.vision }}
              />
            </div>
          </div>
          <div className="border-[1px] border-dashed border-gray-400 w-full" />
          <div className="grid grid-cols-5 gap-2">
            <div className="flex items-center justify-center">
              <div className="bg-[#a51c30] flex justify-center rounded-full p-2">
                <FaPeopleGroup size={40} fill="white" />
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-3">
              <h1 className="font-['lora'] text-4xl lg:text-5xl text-[#2f2f2f]">
                Our <span className="font-['lora'] text-[#213153]">Mission</span>
              </h1>
              <div
                className="text-md lg:text-lg font-semibold text-gray-900"
                dangerouslySetInnerHTML={{ __html: data.mission }}
              />
            </div>
          </div>
          <div className="border-[1px] border-dashed border-gray-400 w-full" />
          <div className="grid grid-cols-5 gap-2">
            <div className="flex items-center justify-center">
              <div className="bg-[#a51c30] flex justify-center rounded-full p-2">
                <FaGraduationCap size={40} fill="white" />
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-3">
              <h1 className="font-['lora'] text-4xl lg:text-5xl text-[#2f2f2f]">
                Our <span className="font-['lora'] text-[#213153]">Values</span>
              </h1>
              <div
                className="text-md lg:text-lg font-semibold text-gray-900"
                dangerouslySetInnerHTML={{ __html: data.value }}
              />
            </div>
          </div>
        </div>
      </section>
    </JouniorLayout>
  );
}

export default JrAboutPage;