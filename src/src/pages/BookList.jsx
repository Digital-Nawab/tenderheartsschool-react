import React, { useState } from "react";
// import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import KursiLayout from "./Kursi/KursiLayout";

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
                  openLink("/assets/pdf/NURSERY.pdf", "nursery booklist");
                }}
              >
                Class Nursery
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink("/assets/pdf/KG I.pdf", "kg1 booklist");
                }}
              >
                Class KG1
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink("/assets/pdf/KG II.pdf", "kg2 booklist");
                }}
              >
                Class KG2
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink("/assets/pdf/I.pdf", "class 1 booklist");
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
                  openLink("/assets/pdf/II.pdf", "class 2 booklist");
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
                  openLink("/assets/pdf/III.pdf", "class 3 booklist");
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
                  openLink("/assets/pdf/IV.pdf", "class 4 booklist");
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
                  openLink("/assets/pdf/V.pdf", "class 5 booklist");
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
                  openLink("/assets/pdf/VI.pdf", "class 6 booklist");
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
                  openLink("/assets/pdf/VII.pdf", "class 7 booklist");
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
                  openLink("/assets/pdf/VIII.pdf", "class 8 booklist");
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
                  openLink("/assets/pdf/IX.pdf", "class 9 booklist");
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
                  openLink("/assets/pdf/X.pdf", "class 10 booklist");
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
                  openLink("/assets/pdf/XI SCI.pdf", "class 10 booklist");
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
                  openLink("/assets/pdf/XI HUM.pdf", "class 10 booklist");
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
                  openLink("/assets/pdf/XI COMM.pdf", "class 10 booklist");
                }}
              >
                Class 11th Commerce
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink("/assets/pdf/XII SCI.pdf", "class 10 booklist");
                }}
              >
                Class 12th Science
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink("/assets/pdf/XII HUM.pdf", "class 10 booklist");
                }}
              >
                Class 12th Humanities
              </a>
            </li>
            <li className="bg-gray-200 w-full">
              <a
                href="##"
                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-[#213153] focus:text-white block"
                onClick={() => {
                  goToLocation({ id: "secId" });
                  openLink("/assets/pdf/XII COMM.pdf", "class 10 booklist");
                }}
              >
                Class 12th Commerce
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

function BookList() {
  return (
    <>
      <KursiLayout>
        <Banner title={"Book List"}></Banner>
        <div className="container mx-auto">
          <h4 className="text-3xl font-bold text-gray-900 underline underline-offset-8 mx-10 my-5">
            Book List
          </h4>
          <section>
            <IframeComponent />
          </section>
        </div>
      </KursiLayout>
    </>
  );
}

export default BookList;
