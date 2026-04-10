import React, { useState } from "react";
import Layout from "../../layout/Layout";
import Banner from "../../utils/Banner";
import KursiLayout from "./KursiLayout";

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
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/cocurriculer/nuserry.pdf", "nursery booklist");
                                }}
                            >
                                Pre-Nur to KG-II
                            </a>
                        </li>
                        <li className="bg-gray-200 w-full">
                            <a
                                href="##"
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/cocurriculer/class1.pdf", "kg1 booklist");
                                }}
                            >
                                CLASSES I & II
                            </a>
                        </li>
                        <li className="bg-gray-200 w-full">
                            <a
                                href="##"
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/cocurriculer/class3.pdf", "kg2 booklist");
                                }}
                            >
                                CLASSES III to V
                            </a>
                        </li>
                        <li className="bg-gray-200 w-full">
                            <a
                                href="##"
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/cocurriculer/class6.pdf", "class 1 booklist");
                                }}
                            >
                                CLASSES VI to VIII
                            </a>
                        </li>
                        <li className="bg-gray-200 w-full">
                            <a
                                href="##"
                                className="font-['lora'] cursor-pointer py-2 text-sm px-2 focus:bg-blue-900 focus:text-white block"
                                onClick={() => {
                                    goToLocation({ id: "secId" });
                                    openLink("/assets/cocurriculer/class9.pdf", "class 2 booklist");
                                }}
                            >
                                CLASSES IX TO XII
                            </a>
                        </li>
                    </ul>
                </section>
                <section
                    id="secId"
                    className="col-span-8 lg:col-span-6 w-full lg:min-h-[70vh] border-4  border-[#213153] p-4"
                >
                    {/* iFrame */}
                    <iframe className="h-full w-full" src={url} title={title} />
                </section>
            </div>
        </>
    );
};

function CoCurricularKursiRoard() {
    return (
        <>
            <KursiLayout>
                {/* <Banner title={"Book List"}></Banner> */}
                <div className="container mx-auto">
                    <h4 className="text-3xl font-bold text-gray-900 underline underline-offset-8 mx-10 my-5">
                        Co-Curricular
                    </h4>
                    <section>
                        <IframeComponent />
                    </section>
                </div>
            </KursiLayout>
        </>
    );
}

export default CoCurricularKursiRoard;