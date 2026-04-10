import React, { useState } from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";

const IframeComponent = () => {
  const [url, setUrl] = useState("/assets/pdf/NURSERY.pdf");
  const [title, setTitle] = useState("");

  const openLink = (link, linkTitle) => {
    setUrl(link);
    setTitle(linkTitle);
  };

  const goToLocation = (props) => {
    console.log(props);
    const element = document.querySelector("#secId");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="grid  grid-cols-8 gap-8 px-10 mb-10 w-full h-full">
        <section className="col-span-8 lg:col-span-2 font-bold  ">
          <h3 className="text-2xl font-['lora'] border-b-4 border-b-[#213153] text-[#213153] pb-2 block p-2">
            Please select :
          </h3>
          <ul className="text-xl flex flex-col items-start gap-2 w-full font-['lora']">
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Nursery( Term I & II) Syllabus 2024-2025.pdf",
                    "Class 1 Syllabus"
                  );
                }}
              >
                Nursery
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Kg I Term I & II Syllabus 2024-2025.pdf",
                    "Class 1 Syllabus"
                  );
                }}
              >
                Class KG I
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/syllabus KG II 2024.pdf",
                    "Class 1 Syllabus"
                  );
                }}
              >
                Class KG II
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CL1 ANNUAL SYLLABUS TERM 1 AND TERM 2 (1) (1).pdf",
                    "Class 1 Syllabus"
                  );
                }}
              >
                Class 1st
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CL2 ANNUAL SYLLABUS TERM 1 AND TERM 2.pdf",
                    "Class 2 Syllabus"
                  );
                }}
              >
                Class 2nd
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 3 ANNUAL SYLLABUS 2024-25.pdf",
                    "Class 3 Syllabus"
                  );
                }}
              >
                Class 3rd
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Class 4 Syllabus 24-25 (1).pdf",
                    "Class 4 Syllabus"
                  );
                }}
              >
                Class 4th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Class 5 Syllabus 24-25.pdf",
                    "Class 5 Syllabus"
                  );
                }}
              >
                Class 5th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Class 6 Syllabus 24-25 FINAL.pdf",
                    "Class 6 Syllabus"
                  );
                }}
              >
                Class 6th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 7 SYLLABUS FINAL.pdf",
                    "Class 7 Syllabus"
                  );
                }}
              >
                Class 7th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 8 SYLLABUS 24-25 FINAL.pdf",
                    "Class 8 Syllabus"
                  );
                }}
              >
                Class 8th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS IX COMPILED SYLLABUS 2024-2025.pdf",
                    "Class 9 Syllabus"
                  );
                }}
              >
                Class 9th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS X COMPILED SYLLABUS 2024-2025.pdf",
                    "Class 10 Syllabus"
                  );
                }}
              >
                Class 10th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 11 PCM,PCB.pdf",
                    "Class 11 Science Syllabus"
                  );
                }}
              >
                Class 11th Science
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 11 HUMANITIES.pdf",
                    "Class 11 Humanities Syllabus"
                  );
                }}
              >
                Class 11th Humanities
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 11 COMMERCE.pdf",
                    "Class 11 Commerce Syllabus"
                  );
                }}
              >
                Class 11th Commerce
              </a>
            </li>
          </ul>
        </section>
        <section
          id="secId"
          className="col-span-8 lg:col-span-6 w-full border-4  border-[#213153] p-4"
        >
          {/* iFrame */}
          <iframe className="h-full w-full" src={url} title={title} />
        </section>
      </div>
    </>
  );
};

function Syllabus() {
  return (
    <>
      <Layout>
        <Banner title={"Book List"}></Banner>
        <div className="container mx-auto">
          <h4 className="text-3xl font-bold text-gray-900 underline underline-offset-8 mx-10 my-5">
            Syllabus
          </h4>
          <section>
            <IframeComponent />
          </section>
        </div>
      </Layout>
    </>
  );
}

export default Syllabus;
