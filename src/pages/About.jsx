import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import Button from "../utils/Button";
import Bullet from "../utils/Bullet";
import Content from "../components/about/Content";
import StatsCounter from "../components/home/StatsCounter";
import Features from "../components/home/Features";
import HomeParallex from "../components/home/HomeParallex";
import AboutFeatures from "../components/about/AboutFeatures";

function About() {
  const aims = [
    {
      title: "GROUNDED",
      description:
        "A self-motivated, critical thinker who is emotionally resilient, physically robust, spiritually alive and happy.",
      img: "/assets/images/grounded.webp", // Replace with the actual image URL
    },
    {
      title: "ROUNDED",
      description:
        "A culturally attuned, socially conscious modern citizen who is politically informed, environmentally aware and technologically fluent.",
      img: "/assets/images/rounded.webp", // Replace with the actual image URL
    },
    {
      title: "UNBOUNDED",
      description:
        "Able to forge ahead confidently, intellectually curious and internationally minded, seeking opportunity and finding achievement.",
      img: "/assets/images/unbounded.webp", // Replace with the actual image URL
    },
  ];
  return (
    <Layout>
      <Banner
        title={"About Campus"}
        img={"/assets/banner/about.jpg"}
        mob={"/assets/banner/aboutMob.jpg"}
      />

      <section className="flex justify-center ">
        <div className="container mx-4">
          <div>
            <Content />
            <StatsCounter />
          </div>
        </div>
      </section>

      <section className="flex justify-start ">
        <div className=" ">
          <div className="">{/* <AboutFeatures /> */}</div>
        </div>
      </section>
      {/* <HomeParallex /> */}

      <section className="bg-[#213153] text-white py-16 px-4 mt-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl lg:text-4xl font-bold font-['lora'] text-center mb-10">Our Aims</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aims.map((aim, index) => (
              <div
                key={index}
                className="bg-white text-[#213153] rounded-lg overflow-hidden shadow-md"
              >
                <img loading="lazy"
                  src={aim.img}
                  alt={aim.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{aim.title}</h3>
                  <p>{aim.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex justify-center lg:my-[100px] my-[50px]">
        <div className="container mx-4">
          <Features />
        </div>
      </section>

      {/* <section className="flex justify-center ">
        <div className="container mx-[150px]">
          <div className="lg:my-[100px] my-[50px]">
            <div className="grid grid-cols-2 gap-[30px]">
              <div className="flex flex-col justify-center gap-5 items-start">
                <h2 className="text-3xl font-semibold ">
                  Welcome to <br />{" "}
                  <strong className="text-[#a51c30] font-bold text-4xl">
                    Tender Hearts School
                  </strong>{" "}
                </h2>
                <p className="text-gray-700 leading-[25px]">
                  Tender Hearts School was started on 12th September 1986 by Sri
                  Ram Memorial Society for the promotion of education. The
                  founder Principal of T.H.S. is Mrs. Roopa Khanna. Mrs. Khanna
                  has specialization of more than 40 years in child psychology
                  and in methods of childhood adaption to academics. Her
                  contribution to the cause of education has been immense. This
                  school began as a Nursery School consisting of one section of
                  Pre-Nursery, one section of Nursery and one section of K.G.
                  Pressure for admissions necessitated the opening of one class
                  every year.
                </p>
                <div>
                  <Button title={"Explore More"} />
                </div>
              </div>
              <div>
                <img loading="lazy"
                  src="https://html.merku.love/shelly/assets/img/abt1.webp"
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="lg:my-[100px] my-[50px]">
            <div className="grid grid-cols-2 gap-[30px]">
              <div>
                <img loading="lazy"
                  src="https://html.merku.love/shelly/assets/img/abt2.webp"
                  alt=""
                />
              </div>
              <div className="flex flex-col justify-center gap-5 items-start">
                <h2 className="text-lg font-semibold ">
                  About Us <br />{" "}
                  <strong className="text-[#a51c30] font-bold text-4xl">
                    Our Mission
                  </strong>{" "}
                </h2>
                <p className="text-gray-700 leading-[25px]">
                  The mission of Tender Hearts School is to provide high quality
                  educational opportunities to enable its students to become
                  responsible, productive citizens and enthusiastic life long
                  learners. T.H.S. through its educational programmes, promotes
                  intellectual curiosity and creative expression, values,
                  diversity and measures success by one's personal development
                  and contribution to the society. At T.H.S, we nurture students
                  to become academically excellent, preparing them for today and
                  inspiring them for tomorrow by creating a stimulating
                  child-centered environment. We believe in continual
                  improvement by dynamic benchmarking thus bringing T.H.S at par
                  with the best in education industry.
                </p>
                <div>
                  <Button title={"Explore More"} />
                </div>
              </div>
            </div>
          </div>
          <div className="lg:my-[100px] my-[50px]">
            <div className="grid grid-cols-2 gap-[30px]">
              <div className="flex flex-col justify-center gap-5 items-start">
                <h2 className="text-3xl font-semibold ">
                  About Us <br />{" "}
                  <strong className="text-[#a51c30] font-bold text-4xl">
                    Our Vision
                  </strong>{" "}
                </h2>
                <div>
                  <p className="text-gray-700 leading-[25px]">
                    The management of T.H.S. strongly believes that it is very
                    important to lay strong base and foundation in a child’s
                    formative years by instilling 5 R's (1.Respect for
                    parents-Behavioral Development, 2. Respect for
                    teachers-Educational Development, 3. Respect for
                    Society-Moral and Social Development, 4.Respect for
                    Nation-Developing National Leadership, 5. Respect for Self-
                    Self-realization) so as to give him/her a secure future and
                    thus developing an individual who is-
                  </p>
                  <div className="flex flex-col gap-3 mt-4">
                    <Bullet bullet=" Confident, well mannered, articulate, happy and with high self-esteem." />
                    <Bullet bullet=" Academically strong, being able to diagnose his/her own strengths and weaknesses." />
                    <Bullet bullet=" Talented and resourceful in many ways." />
                    <Bullet bullet=" Fluent in spoken English with a rich vocabulary, proper pronunciation and expression." />
                    <Bullet bullet="Able to distinguish right from wrong, conscious of others and service oriented." />
                  </div>
                </div>
              </div>
              <div>
                <img loading="lazy"
                  src="https://html.merku.love/shelly/assets/img/abt1.webp"
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="lg:my-[100px] my-[50px]">
            <div className="grid grid-cols-2 gap-[30px]">
              <div>
                <img loading="lazy"
                  src="https://html.merku.love/shelly/assets/img/abt2.webp"
                  alt=""
                />
              </div>
              <div className="flex flex-col justify-center gap-5 items-start">
                <h2 className="text-lg font-semibold ">
                  About Us <br />{" "}
                  <strong className="text-[#a51c30] font-bold text-4xl">
                    Our Values
                  </strong>{" "}
                </h2>
                <div className="flex flex-col gap-3 mt-4">
                  <Bullet bullet=" Confident, well mannered, articulate, happy and with high self-esteem." />
                  <Bullet bullet=" Our guiding principle : ‘Every child is unique’" />
                  <Bullet bullet=" Our focus: ‘To prepare respectful and responsible global citizens’" />
                  <Bullet bullet=" Our belief: ‘To teach is to touch lives forever’" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </Layout>
  );
}

export default About;
