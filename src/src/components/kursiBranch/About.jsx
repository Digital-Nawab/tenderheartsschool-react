import React from "react";
import Button from "../../utils/Button";

function About({ title, img = "/assets/images/about1.webp" }) {
  return (
    <div>
      <div>
        <div className="lg:my-[100px] my-[50px]">
          <div className="grid lg:grid-cols-2 gap-[40px]">
            <div
              data-aos="fade-down"
              className="flex flex-col items-start justify-center "
            >
              <h1 className="font-['lora'] text-white bg-red-700 px-2 uppercase font-semibold">
                About Campus
              </h1>
              <h1 className="font-['lora'] font-semibold w-full text-start text-2xl lg:text-4xl mb-4 text-[#2f2f2f]">
                Welcome to THS{" "}
                <span className="font-['lora'] text-2xl lg:text-4xl block w-full text-start text-[#a51c30]">
                  {title}
                </span>
              </h1>
              <h3 className="text-md lg:text-lg font-semibold text-gray-900">
                T.H.S {title} Branch has been granted affiliation by the Central
                Board of Secondary Education, New Delhi in 2014.
              </h3>
              <br />
              <h4 className="text-md lg:text-lg font-semibold text-gray-900">
                Tender Hearts School was started on 12th September 1986 by Sri
                Ram Memorial Society for the promotion of education. The founder
                Principal of T.H.S. is Mrs. Roopa Khanna. Mrs. Khanna has
                specialization of more than 40 years in child psychology and in
                methods of childhood adaption to academics. Her contribution to
                the cause of education has been immense.
              </h4>
              <Button to="/ths-international-kursi-road/about" title="Read More" />
            </div>
            <div data-aos="fade-down" className="flex items-center h-full">
              <div className="homeAbout_img relative h-fit">
                <img loading="lazy" src={img} alt="image not found" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
