import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import { useParams } from "react-router-dom";

const data = [
  {
    id: 1,
    img: "/assets/images/message/Harsh.webp",
    name: "Mr. Harsh Khanna",
    position: "Chairman",
    bread: "Chairman's Message",
    message: (
      <p>
        Tender Hearts school has been promoting educational excellence for
        almost three decades now. As a premier educational institution, it has
        created a niche in the field of education which meets all prospective
        parents' expectations. We are known as a friendly and caring educational
        community, which values a holistic approach to education. We, as adults,
        have all been seeking ways to impart the best educational experience to
        our children.
        <br /> <br /> "A Good School" is the place which not only provides
        children with formal education but also prepares them to meet global
        challenges in life. Tender Hearts School is the final destination where
        you will find the integration of academic excellence with co-curricular
        activities. We aim to deliver an international education beyond the
        limits. While creating a harmonious multi-cultural learning environment,
        we give equal importance to the students of all backgrounds and
        nationalities, all races and religions.
        <br /> <br /> Tender Hearts School offers an educational experience
        which will facilitate a child to play a leading role in tomorrow's
        society. Our program allows every child to be known as an individual,
        and to be encouraged and challenged accordingly. While we have high
        expectations, we believe every child can succeed as our talented
        teachers encourage students to grow and develop to their full potential.
        <br /> <br /> We believe that a curriculum of excellence with a global
        dimension is central to the education of children to face challenges of
        the 21st century with confidence. The selection of the right school is
        one of the most important decisions you must make.
      </p>
    ),
    url: "chairman_message",
  },
  {
    id: 2,
    img: "/assets/images/message/Roopa.webp",
    name: "Mrs. Roopa Khanna",
    position: "Director",
    bread: "Director's Message",
    message: (
      <p>
        Education is more about application of knowledge than mere gathering of
        information. Our children need to be armed with the power of
        distinguishing between the right and wrong, with the ability to
        demarcate knowledge attained and wisdom gained, through education. The
        rigorous academic program, wide array of sporting and non-sporting
        co-curricular options, outward-bound activities provide ample
        opportunities for students to acquire essential leadership skills.
        <br /> <br /> We value decorum, courtesy, self-discipline and honesty
        because the world values these virtues as strengths that will help
        students rise above the pack and achieve respect in their chosen fields.
        We believe that children should be encouraged to aim high and be guided
        to do their best in everything they do. While focusing on their areas of
        interest, every learning experience should help them explore new
        possibilities and new ways. We will foster global mindedness through
        interactions with organizations, institutions and universities around
        the world. We nurture the talent in each child so as to develop them as
        confident communicators.
        <br /> <br /> Parents aspire to provide the best of learning
        opportunities to their children with a firm foundation in knowledge,
        skills and values. Therefore, parents are integral to the realization of
        our goals and their overwhelming trust in what we do has always been a
        great inspiration. We look forward to building a culture of excellence
        and embodiment of values.
        <br /> <br /> We welcome you to Tender Hearts School, a world of
        learning in enjoyable ways, a world where every child is guided and
        stimulated to grow to his/her full potential. I invite parents and
        students to be a part of the THS family, sharing common ideas and
        aspirations through a challenging yet enriching educational experience
        for our students.
      </p>
    ),
    url: "director_message",
  },
  {
    id: 3,
    img: "/assets/images/message/rishi.webp",
    name: "Mr. Rishi Khanna",
    position: "President",
    bread: "President's Message",
    message: (
      <p>
        {" "}
        Tender Hearts School believes in building creative and dynamic leaders
        of tomorrow who will lead by example and richly contribute to our nation
        and to the world. We offer a unique blend of curricula that enables easy
        transition of students from School to Tertiary Education anywhere in the
        world. We believe that, holistic education can be achieved by providing
        educational opportunities that synthesize internationally acclaimed
        educational practices with India's rich heritage.
        <br /> <br /> Our quest is to shape THS as an institution that we can be
        proud of. We believe that each of our student is a unique individual
        with equal potential to make a positive contribution to our school and
        society. We aim to provide the direction, counsel, and support that
        every student needs to reach his/her full potential.
        <br /> <br /> With the strong belief that \"Schools are Living
        Organizations that influence Lives\", we understand the needs of our
        students, and those of the society. I seek your support and
        collaboration in shaping tomorrow's India. Let's come together and move
        ahead with a vision for academic and human excellence.
        <br /> <br /> I am certain that this Temple of Learning will help the
        students to grow. I am sure that every child admitted to the school will
        find a warm, friendly and supportive atmosphere. We look forward to
        welcoming your child to Tender Hearts School.
      </p>
    ),
    url: "president_message",
  },
  {
    id: 4,
    img: "/assets/images/message/vice.webp",
    name: "Dr. Rashmita Khanna",
    position: "Vice President",
    bread: "Vice President's Message",
    message: (
      <p>
        To be spiritually conscious, socially responsible and morally upright is
        the core dimension of Tender Hearts School's vision of education. We
        know that success is not a destination but a journey, believing in the
        philosophy that victory belongs to the most persevering. When it comes
        to success, I believe that close monitoring of students is a vital
        component.
        <br /> <br />
        The feel at THS is a unique, friendly environment where all students are
        able to develop both academically and personally. "Praise the children
        and they will blossom." The focus is on encouraging the children
        and satisfying their inquisitive minds through concept clarity. We take
        pride in developing their talents, boosting their confidence and
        enhancing their skills that prepare them for a bright future.
        <br /> <br /> We deem it our proud privilege to have a legacy of more
        than 30 years in the field of education and in the years to come to
        serve our nation by lighting & igniting this power of knowledge in the
        mind and soul of each and every THSitian that comes our way.
      </p>
    ),
    url: "vicepresident_message",
  },
];

function Message() {
  const { url } = useParams();
  const [serviceData, setServiceData] = useState();
  useEffect(() => {
    var service = data.find((service) => service.url === url);
    setServiceData(service);
  }, [url]);
  return (
    <Layout>
      {/* <Banner title={"Prestige Messages"} breadcrum={serviceData?.bread} /> */}

      <section  className="container mx-auto">
        <div data-aos="fade-down" className="px-3 flex flex-col items-center gap-2 mt-[30px]">
          <h1 className="font-['lora'] font-semibold text-3xl lg:text-5xl text-[#2f2f2f]">
            Note from{" "}
            <span className="font-['lora'] text-[#213153]">
              {serviceData?.position}
            </span>
          </h1>
          <p className="lg:text-xl">Welcome to Tender Hearts School-CBSE</p>
        </div>
        <div className="my-[30px] hidden lg:block lg:my-[50px]">
          <div className=" p-5 lg:p-12 grid   grid-cols-1 lg:grid-cols-3 gap-5">
            <div data-aos="fade-down" className="col-span-2 ">
              <div className="flex flex-col gap-2 items-start lg:pr-12">
                <p className=" text-lg">{serviceData?.message}</p>
              </div>
            </div>
            <div data-aos="fade-down" className="flex flex-col justify-start gap-4 lg:gap-8 w-full">
              <img loading="lazy"
                width={400}
                height={400}
                className="shadow-xl  rounded-full shadow-gray-900"
                src={serviceData?.img}
                alt=""
                loading="lazy"
              />
              <div className="flex flex-col items-center ">
                <h1 className="text-4xl font-['lora']">{serviceData?.name}</h1>
                <h2 className="text-xl bg-red-700 px-2 italic text-white">
                  {serviceData?.position}
                </h2>
              </div>
            </div>
          </div>
        </div>
        <div className="my-[30px] lg:hidden block lg:my-[50px]">
          <div className=" p-5 lg:p-12 grid   grid-cols-1 lg:grid-cols-3 gap-5">
          <div data-aos="fade-down" className="flex flex-col justify-start gap-4 lg:gap-8 w-full">
              <img loading="lazy"
                width={400}
                height={400}
                className="shadow-xl  rounded-full shadow-gray-900"
                src={serviceData?.img}
                alt=""
                loading="lazy"
              />
              <div className="flex flex-col items-center ">
                <h1 className="text-4xl font-['lora']">{serviceData?.name}</h1>
                <h2 className="text-xl bg-red-700 px-2 italic text-white">
                  {serviceData?.position}
                </h2>
              </div>
            </div>
            <div data-aos="fade-down" className="col-span-2 ">
              <div className="flex flex-col gap-2 items-start lg:pr-12">
                <p className=" text-lg">{serviceData?.message}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Message;
