import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";

import {
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";

const CUSTOM_ANIMATION = {
  mount: { scale: 1 },
  unmount: { scale: 0.9 },
};

function Icon({ id, open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`${id === open ? "rotate-180" : ""} h-5 w-5 transition-transform`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}

export function AccordionCustomAnimation() {
  const [open, setOpen] = React.useState(0);
  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  const [openAcc1, setOpenAcc1] = React.useState(true);
  const [openAcc2, setOpenAcc2] = React.useState(true);

  const handleOpenAcc1 = () => setOpenAcc1((cur) => !cur);
  const handleOpenAcc2 = () => setOpenAcc2((cur) => !cur);

  return (
    <div>
      <div className="grid lg:grid-cols-2 w-full h-full px-10 py-10 gap-5">
        <section className=" border-4 border-b-[#213153] bg-[#eeeeee] pb-5">
          <h1 className="bg-[#213153] text-white font-['lora'] text-2xl px-5 py-1">
            School Uniform (SUMMER)
          </h1>
          <Accordion
            open={openAcc1}
            icon={<Icon id={1} open={open} />}
            animate={CUSTOM_ANIMATION}
            className="px-5"
          >
            <AccordionHeader
              onClick={handleOpenAcc1}
              className="text-xl font-['lora'] font-bold"
            >
              Kindergarten To III(Monday, Tuesday, Thursday, Friday)
            </AccordionHeader>
            <AccordionBody className="text-base font-normal text-black">
              <div>
                <strong>Girls :</strong> Beige Tunic ( Pre-primary section),
                Beige Skirts (Class 1-12), Light Blue Shirt (Half Sleeves),
                Socks-Beige with Blue Stripes, School Belt, Black Shoes.
              </div>
              <div>
                <strong>Boys :</strong> Beige Half Pant (class - Kindergarten
                -3)/ Beige Trouser (class 4 to 12), Light Blue Shirt (Half
                Sleeves), Socks-Beige with Blue Stripes, School Belt, Black
                Shoes.
              </div>
            </AccordionBody>
          </Accordion>

          <Accordion
            open={open === 2}
            icon={<Icon id={2} open={open} />}
            animate={CUSTOM_ANIMATION}
            className="px-5"
          >
            <AccordionHeader
              onClick={() => handleOpen(2)}
              className="text-xl font-['lora'] font-bold"
            >
              Kindergarten To III(Wednesday, Saturday)
            </AccordionHeader>
            <AccordionBody className="text-base">
              <div>
                <strong className="font-bold">Girls :</strong> House Colour
                T-Shirt with School Monogram, Lowers – Navy Blue with 2 side
                stripes in one single colour, Shoes in House Colours, Socks-
                Plain Navy Blue
              </div>
              <div>
                <strong className="font-bold">Boys :</strong> House Colour
                T-Shirt with School Monogram, Lowers – Navy Blue with 2 side
                stripes in one single colour, Shoes in House Colours, Socks-
                Plain Navy Blue
              </div>
            </AccordionBody>
          </Accordion>
        </section>

        <section className=" border-4 border-b-[#B71C1C] bg-[#eeeeee] pb-5">
          <h1 className="bg-[#B71C1C] text-white font-['lora'] text-2xl px-5 py-1">
            School Uniform (WINTER)
          </h1>
          <Accordion
            open={openAcc2}
            icon={<Icon id={3} open={open} />}
            animate={CUSTOM_ANIMATION}
            className="px-5"
          >
            <AccordionHeader
              onClick={handleOpenAcc2}
              className="text-xl font-['lora'] font-bold"
            >
              Kindergarten To III(Monday, Tuesday, Thursday, Friday)
            </AccordionHeader>
            <AccordionBody className="text-base font-normal text-black">
              <div className="pb-2">
                <strong>Girls :</strong> Beige Trousers, Light Blue Shirt with
                School Monogram,Tie – Navy Blue + Beige, Belt – Weaving with
                single Beige stripe, Blazer Jacket (Pre Nursery to III), Navy
                Blue Sweater (Half / Full- with School Monogram) with single
                beige stripe on bottom border, cuff border(in Full Sweater), arm
                hole borders(in Half Sweater), neck line, Socks –Beige with 1
                Navy Blue Stripe
              </div>
              <div>
                <strong>Boys :</strong> Beige Trousers, Light Blue Shirt with
                School Monogram,Tie – Navy Blue + Beige, Belt – Weaving with
                single Beige stripe, Blazer Jacket (Pre Nursery to III),, Navy
                Blue Sweater (Half / Full- with School Monogram) with single
                beige stripe on bottom border, cuff border(in Full Sweater), arm
                hole borders(in Half Sweater), neck line, Socks –Beige with 1
                Navy Blue Stripe
              </div>
            </AccordionBody>
          </Accordion>

          <Accordion
            open={open === 4}
            icon={<Icon id={4} open={open} />}
            animate={CUSTOM_ANIMATION}
            className="px-5"
          >
            <AccordionHeader
              onClick={() => handleOpen(4)}
              className="text-xl font-['lora'] font-bold"
            >
              Kindergarten To III(Wednesday, Saturday)
            </AccordionHeader>
            <AccordionBody className="text-base">
              <div>
                <strong className="font-bold">Girls :</strong> Hoodies in House
                Colour with School Monogram, Lowers – Navy Blue with 2 side
                stripes in one single colour,Shoes in House Colours, Socks-
                Plain Navy Blue
              </div>
              <div>
                <strong className="font-bold">Boys :</strong> Hoodies in House
                Colour with School Monogram, Lowers – Navy Blue with 2 side
                stripes in one single colour,Shoes in House Colours, Socks-
                Plain Navy Blue
              </div>
            </AccordionBody>
          </Accordion>
        </section>
      </div>
    </div>
  );
}

function SchoolUniform() {
  return (
    <>
      <Layout>
        {/* <Banner title={"School Uniform"}></Banner> */}
        <div className="container mx-auto">
          <h4 className="text-3xl font-bold text-gray-900 underline underline-offset-8 mx-10 mt-10">
            School Uniform
          </h4>
          <AccordionCustomAnimation></AccordionCustomAnimation>
        </div>
      </Layout>
    </>
  );
}

export default SchoolUniform;
