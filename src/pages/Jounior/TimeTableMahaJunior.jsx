import React, { useState } from "react";
// import Layout from "../../layout/Layout";
// import Banner from "../../utils/Banner";
import JouniorLayout from "./JouniorLayout";

const IframeComponent = () => {
    const [url, setUrl] = useState("/assets/timetable/cl-1st.jpeg");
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
                                    openLink("/assets/timetable/cl-1st.jpeg", "nursery booklist");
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
                                    openLink("/assets/timetable/cl-2nd.jpeg", "kg1 booklist");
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
                                    openLink("/assets/timetable/cl-3rd.jpeg", "kg2 booklist");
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
                                    openLink("/assets/timetable/cl-4th.jpeg", "class 1 booklist");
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
                                    openLink("/assets/timetable/cl-5thA.jpeg", "class 2 booklist");
                                }}
                            >
                                Class 5th A
                            </a>
                        </li>
                        <li className="bg-gray-200 w-full">
                            <a
                                href="##"
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/timetable/cl-5thB.jpeg", "class 3 booklist");
                                }}
                            >
                                Class 5th B
                            </a>
                        </li>
                        <li className="bg-gray-200 w-full">
                            <a
                                href="##"
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/timetable/cl-6th.jpeg", "class 4 booklist");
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
                                    openLink("/assets/timetable/cl-7th.jpeg", "class 5 booklist");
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
                                    openLink("/assets/timetable/cl-8th.jpeg", "class 6 booklist");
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
                                    openLink("/assets/timetable/cl-9th.jpeg", "class 7 booklist");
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
                                    openLink("/assets/timetable/cl-10thA.jpeg", "class 8 booklist");
                                }}
                            >
                                Class 10th A
                            </a>
                        </li>
                        <li className="bg-gray-200 w-full">
                            <a
                                href="##"
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/timetable/cl-10thB.jpeg", "class 9 booklist");
                                }}
                            >
                                Class 10th B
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

function TimeTableMahaJunior() {
    return (
        <>
            <JouniorLayout>
                {/* <Banner title={"Book List"}></Banner> */}
                <div className="container mx-auto">
                    <h4 className="text-3xl font-bold text-gray-900 underline underline-offset-8 mx-10 my-5">
                        Time Table
                    </h4>
                    <section>
                        <IframeComponent />
                    </section>
                </div>
            </JouniorLayout>
        </>
    );
}

export default TimeTableMahaJunior;
