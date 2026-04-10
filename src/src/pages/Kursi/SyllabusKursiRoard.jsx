import React, { useState } from "react";
// import Layout from "../../layout/Layout";
// import Banner from "../../utils/Banner";
import KursiLayout from "./KursiLayout";

const IframeComponent = () => {
  const [url, setUrl] = useState("/assets/pdf/PRE - NURSERY 25-26 SYLLABUS TERM 1.pdf");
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
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/PRE - NURSERY 25-26 SYLLABUS TERM 1.pdf",
                    "nursery booklist"
                  );
                }}
              >
                Class Pre Nursery
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/NUR 25-26 SYLLABUS TERM 1.pdf",
                    "nursery booklist"
                  );
                }}
              >
                Class Nursery
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/KG I 25-26 SYLLABUS TERM 1.pdf",
                    "kg1 booklist"
                  );
                }}
              >
                Class KG1
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/KG II 25-26 SYLLABUS TERM 1.pdf",
                    "kg2 booklist"
                  );
                }}
              >
                Class KG2
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/SYLLABUS 25-26 CLASS 1.pdf",
                    "class 1 booklist"
                  );
                }}
              >
                Class 1st
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/SYLLABUS 25-26 CLASS 2.pdf",
                    "class 2 booklist"
                  );
                }}
              >
                Class 2nd
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/SYLLABUS 25-26 CLASS 3.pdf",
                    "class 3 booklist"
                  );
                }}
              >
                Class 3rd
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Class 4 Syllabus 24-25 (1).pdf",
                    "class 4 booklist"
                  );
                }}
              >
                Class 4th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Class 5 Syllabus 24-25.pdf",
                    "class 5 booklist"
                  );
                }}
              >
                Class 5th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/Class 6 Syllabus 24-25 FINAL.pdf",
                    "class 6 booklist"
                  );
                }}
              >
                Class 6th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 7 SYLLABUS FINAL.pdf",
                    "class 7 booklist"
                  );
                }}
              >
                Class 7th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 8 SYLLABUS 24-25 FINAL.pdf",
                    "class 8 booklist"
                  );
                }}
              >
                Class 8th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS IX COMPILED SYLLABUS 2024-2025.pdf",
                    "class 9 booklist"
                  );
                }}
              >
                Class 9th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS X COMPILED SYLLABUS 2024-2025.pdf",
                    "class 10 booklist"
                  );
                }}
              >
                Class 10th
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 11 PCM,PCB.pdf",
                    "class 10 booklist"
                  );
                }}
              >
                Class 11th Science
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 11 COMMERCE.pdf",
                    "class 10 booklist"
                  );
                }}
              >
                Class 11th Humanities
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink(
                    "/assets/pdf/CLASS 11 HUMANITIES.pdf",
                    "class 10 booklist"
                  );
                }}
              >
                Class 11th Humanities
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

function SyllabusKursiRoard() {
  return (
    <>
      <KursiLayout>
        {/* <Banner title={"Book List"}></Banner> */}
        <div className="container mx-auto">
          <h4 className="text-3xl font-bold text-gray-900 underline underline-offset-8 mx-10 my-5">
            Syllabus
          </h4>
          <section>
            <IframeComponent />
          </section>
        </div>
      </KursiLayout>
    </>
  );
}

export default SyllabusKursiRoard;
