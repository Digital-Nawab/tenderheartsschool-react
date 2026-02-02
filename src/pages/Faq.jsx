import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import {
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
import { NavLink } from "react-router-dom";

function Icon({ id, open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`${id === open ? "rotate-180" : ""} h-5 w-5 transition-transform mr-2`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}
const CUSTOM_ANIMATION = {
  mount: { scale: 1 },
  unmount: { scale: 0.9 },
};

const Faq = () => {
  const [open, setOpen] = React.useState(1);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <>
      <Layout>
        {/* <Banner title={"FAQ"} /> */}
        <div className="container mx-auto my-10 px-4">
          <h1 className="text-3xl font-bold text-gray-900 underline underline-offset-8 underline-[#a51c30] mb-5">
            Frequently Asked Questions
          </h1>

          <Accordion
            className="pt-5"
            open={open === 1}
            animate={CUSTOM_ANIMATION}
            icon={<Icon id={1} open={open} />}
          >
            <AccordionHeader
              className='font-["lora"] bg-[#213153] text-white hover:text-white pl-2'
              onClick={() => handleOpen(1)}
            >
              Is the school affiliated?
            </AccordionHeader>
            <AccordionBody className="bg-white shadow-lg rounded-lg p-6">
              <ul className="list-none pl-6 space-y-2 text-gray-800 ">
                <li>Yes, Tender Hearts School is Affiliated to CBSE</li>
              </ul>
            </AccordionBody>
          </Accordion>

          <Accordion
            open={open === 2}
            animate={CUSTOM_ANIMATION}
            icon={<Icon id={2} open={open} />}
          >
            <AccordionHeader
              className='font-["lora"] bg-[#213153] text-white hover:text-white pl-2'
              onClick={() => handleOpen(2)}
            >
              Where is the school located?
            </AccordionHeader>
            <AccordionBody className="bg-white shadow-lg rounded-lg p-6">
              <h1 className="text-md font-semibold text-gray-900 mb-4 text-left">
                {" "}
                Tender Hearts School having 4 branches in Lucknow city as
                mentioned below
              </h1>

              <ul className="list-none pl-6 space-y-2 text-blue-800 underline ">
                <li>
                  <NavLink to="/ths-international-kursi-road">
                    Tender Hearts School-Kursi Road branch- GS-160, Adharkhera
                    Kursi Road, Lucknow (U.P), India.
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/jankipuram-branch">
                    Tender Hearts School-Mahanagar Sr Branch- B-937,Mahanagar
                    Lucknow – (U.P. ) , India.
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/mahanagar-(senior)-branch">
                    Tender Hearts School-Mahanagar Jr Branch- B-138,Sector-C,
                    Mahanagar Lucknow – (U.P. ), India.
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/mahanagar-junior-branch">
                    Tender Hearts School-Jankipuram Branch-
                    B-2/72,Sector-F,Jankipuram Lucknow – (U.P.), India.
                  </NavLink>
                </li>
              </ul>
            </AccordionBody>
          </Accordion>

          <Accordion
            open={open === 3}
            animate={CUSTOM_ANIMATION}
            icon={<Icon id={3} open={open} />}
          >
            <AccordionHeader
              className='font-["lora"] bg-[#213153] text-white hover:text-white pl-2'
              onClick={() => handleOpen(3)}
            >
              The school is running up to which class?
            </AccordionHeader>
            <AccordionBody className="bg-white shadow-lg rounded-lg p-6">
              <ul className="list-none pl-6 space-y-2 text-gray-800 ">
                <li>Presently from Pre-Nursery to class XII.</li>
              </ul>
            </AccordionBody>
          </Accordion>

          <Accordion
            open={open === 4}
            animate={CUSTOM_ANIMATION}
            icon={<Icon id={4} open={open} />}
          >
            <AccordionHeader
              className='font-["lora"] bg-[#213153] text-white hover:text-white pl-2'
              onClick={() => handleOpen(4)}
            >
              What is the age criteria for admission?
            </AccordionHeader>
            <AccordionBody className="bg-white shadow-lg rounded-lg p-6">
              <h1 className="text-md font-semibold text-gray-900 mb-4 text-left">
                {" "}
                Below are the age criteria for admission
              </h1>
              <ul className="list-none pl-6 space-y-2 text-gray-800 ">
                <li>Nursery - 3.5 Years</li>
                <li>KG-I - 4.5 Years</li>
                <li>KG-II - 5.5 Years</li>
                <li>Class-I - 6.5 Years</li>
              </ul>
            </AccordionBody>
          </Accordion>

          <Accordion
            open={open === 5}
            animate={CUSTOM_ANIMATION}
            icon={<Icon id={5} open={open} />}
          >
            <AccordionHeader
              className='font-["lora"] bg-[#213153] text-white hover:text-white pl-2'
              onClick={() => handleOpen(5)}
            >
              What documents are required to be submitted at the time of
              admission?
            </AccordionHeader>
            <AccordionBody className="bg-white shadow-lg rounded-lg p-6">
              <h1 className="text-md font-semibold text-gray-900 mb-4 text-left">
                {" "}
                KG-I - Class I
              </h1>
              <ul className="list-none pl-6 space-y-2 text-gray-800 ">
                <li>Proof of age (Birth Certificate)</li>
                <li>Residence proof</li>
                <li>
                  Info regarding any medical problem (Medical Certificate)
                </li>
                <li>ID proof</li>
                <li>5 copies of student photo</li>
                <li>2 copy of family photography</li>
                <li>
                  In case of 'Transfer Case' a certificate from the employer
                  stating the details of posting/transfer to Lucknow along with
                  the joining letter
                </li>
                <li>Aadhar Card</li>
              </ul>
              <h1 className="pt-2 text-md text-gray-900 font-semibold text-left mb-4">
                {" "}
                KG-II - Class XII
              </h1>

              <ul className="list-none pl-6 space-y-2 text-gray-800 ">
                <li> Transfer Certificate ( Birth Certificate)</li>
                <li> Previous school report card</li>
                <li> Proof of residence address</li>
                <li>Medical Certificate</li>
                <li>5 copies of student photo</li>
                <li>2 copy of family photography</li>
                <li>
                  In case of 'Transfer Case' a certificate from the employer
                  stating the details of posting/transfer to Lucknow along with
                  the joining letter
                </li>
                <li>Aadhar Card</li>
              </ul>
            </AccordionBody>
          </Accordion>
        </div>
      </Layout>
    </>
  );
};

export default Faq;
