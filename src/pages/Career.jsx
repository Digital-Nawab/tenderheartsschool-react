import React, { useState } from "react";
import axios from "axios";
import Button from "../utils/Button";
import Bullet from "../utils/Bullet";
import Banner from "../utils/Banner";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import Layout from "../layout/Layout";
import { Card, Input, Typography } from "@material-tailwind/react";

function Career() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    subject: "teaching",
    phone: "",
    email: "",
    resume: null,
    message: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const data ={
      first_name: formData.first_name,
      last_name: formData.last_name,
      subject: formData.subject,
      phone: formData.phone,
      email: formData.email,
      message: formData.message,
      resume: formData.resume
    }
   

    try {
      const response = await axios.post(
        "https://ths.digitalnawab.com/api/career",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setSuccess("Application submitted successfully!");
      setFormData({
        first_name: "",
        last_name: "",
        subject: "teaching",
        phone: "",
        email: "",
        resume: null,
        message: "",
      });
      document.getElementById("resume-upload").value = null;
    } catch (err) {
      setError(
        err.response?.data?.message || "An error occurred while submitting the form."
      );
    }
  };

  return (
    <Layout>
      <Banner
        title={"Career"}
        img={"/assets/banner/carrer.jpg"}
        mob="/assets/banner/carrerMob.jpg"
      />
      <div className="container mx-auto my-10 px-4">
        <div className="grid grid-cols-7 gap-10">
          <div data-aos="fade-down" className="lg:col-span-3 col-span-7">
            <h1 className="font-['lora'] text-2xl font-semibold lg:text-4xl text-[#2f2f2f] mb-5">
              <span className="font-['lora'] text-[#213153]">Career</span>
            </h1>
            <div className="flex flex-col gap-5">
              <div className="border-2 border-dashed border-red-400 p-7 flex flex-col gap-4">
                <h1 className="text-2xl font-['lora'] font-[500]">
                  Empowering Educators for Lifelong Growth
                </h1>
                <p className="text-md text-gray-700 text-left">
                  At Tender Hearts School, we provide a nurturing and dynamic
                  teaching environment, enriched by continuous international
                  training programs. These programs foster both spiritual and
                  mental growth, ensuring our educators remain thoughtful,
                  inspired, and committed to child-centered teaching practices.
                </p>
                <p>
                  We offer a competitive salary and remuneration package, along
                  with a safe and supportive work environment. Our teachers
                  benefit from ample training and career advancement
                  opportunities, paving the way for professional and personal
                  development.
                </p>
              </div>
            </div>
          </div>
          <div data-aos="fade-down" className="lg:col-span-4 col-span-7">
            <div className="mb-3">
              <h1 className="font-['lora'] text-2xl font-semibold lg:text-4xl text-[#2f2f2f]">
                Apply For <span className="font-['lora'] text-[#a51c30]">This Job</span>
              </h1>
            </div>
            <p className="text-md text-gray-700 text-left p-2">
              Prepare a PDF or DOC for your resume and fill the following form.
              We will contact you as soon as possible.
            </p>
            {error && <p className="text-red-500 text-center">{error}</p>}
            {success && <p className="text-green-500 text-center">{success}</p>}
            <div className="w-full border-[2px] border-red-400" />
            <Card color="transparent" shadow={false}>
              <form className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-full mx-auto" >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="col-span-1">
                    <input
                      type="text"
                      name="first_name"
                      placeholder="First Name"
                      className="w-full border border-gray-400 rounded pl-3 py-2 focus:outline-none focus:border-gray-900 placeholder-bold"
                      value={formData.first_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <input
                      type="text"
                      name="last_name"
                      placeholder="Last Name"
                      className="w-full border border-gray-400 rounded pl-3 py-2 focus:outline-none focus:border-gray-900 placeholder-bold"
                      value={formData.last_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Id"
                      className="w-full border border-gray-400 rounded pl-3 py-2 focus:outline-none focus:border-gray-900 placeholder-bold"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <input
                      type="text"
                      name="phone"
                      placeholder="Phone Number"
                      className="w-full border border-gray-400 rounded pl-3 py-2 focus:outline-none focus:border-gray-900 placeholder-bold"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <div className="relative">
                      <select
                        name="subject"
                        className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-gray-400 rounded pl-3 pr-8 py-2.5 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm focus: appearance-none cursor-pointer"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="teaching">Teaching</option>
                        <option value="sports">Sports</option>
                        <option value="yoga">Yoga</option>
                        <option value="music">Music</option>
                        <option value="dance">Dance</option>
                        <option value="accountant">Accountant</option>
                        <option value="others">Others</option>
                      </select>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.2"
                        stroke="currentColor"
                        className="h-5 w-5 ml-1 absolute top-2.5 right-2.5 text-slate-700"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="col-span-1">
                    <div className="flex items-center">
                      <input
                        type="file"
                        id="resume-upload"
                        name="resume"
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        required
                      />
                      <label
                        htmlFor="resume-upload"
                        className="w-full border border-gray-400 rounded pl-3 py-0 flex items-center justify-between cursor-pointer"
                      >
                        <span className="text-gray-700">
                          {formData.resume ? formData.resume.name : "Choose File"}
                        </span>
                        <span className="bg-[#a51c30] text-white px-3 py-2 hover:bg-red-600 transition-colors">
                          Browse
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-6 mt-4">
                  <div className="col-span-2">
                    <textarea
                      name="message"
                      className="w-full h-28 border border-gray-400 rounded pl-3 py-2 focus:outline-none focus:border-gray-900"
                      placeholder="Type your message here..."
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="flex justify-center">
                  <button onClick={handleSubmit}>

                  <Button title="Submit" />
                  </button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Career;