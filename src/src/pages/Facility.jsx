import React from "react";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";

const features = [
  { title: "Refinement of senses" },
  { title: "Gross motor development" },
  { title: "Fine motor development" },
  { title: "Language development" },
  { title: "Social development" },
  { title: "Cognitive skill development" },
  { title: "Development of concepts" },
  { title: "Care for the environment" },
  { title: "Creative arts and music" },
];
const facilities = [
  {
    id: 1,
    title: "SPSSA",
    description:
      "Sri Padampat Singhania Sports Academy was inaugurated by Former Cricketer R.P Singh on 19th May 2019 at THS Kursi Road.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 2,
    title: "Playground",
    description:
      "The school has a spacious playground having Lawn Tennis Court, Basketball Court, Football and Cricket ground, a separate kids play area with a Jumbo Play Station, Trampoline & a Sand Activity Area. There is a plan to have a Swimming Pool in the near future.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 3,
    title: "Art and Craft Room",
    description:
      "Students display their creativity in the Art and Craft room. They are taught to recycle waste products into various craft items and utility items.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 4,
    title: "Library",
    description:
      "A well equipped library with books on various subjects, encyclopedias and periodicals is available for students. There is a proper provision of reading room and reference section.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 5,
    title: "Laboratories",
    description:
      "We have the most updated Science, Computers and Maths laboratories.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 6,
    title: "Indoor Sports Room",
    description:
      "We have a separate room for indoor games like Table Tennis, Carrom, Chess, etc.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 7,
    title: "Music And Dance Room",
    description:
      "We have well equipped Music and Dance rooms to bring out the hidden talents that are latent among the students. Music and Dance classes are included in the time table of each class.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 8,
    title: "Health Care",
    description:
      "Health camps for regular dental/eye check-up/ other medical examination of students are held to keep them healthy.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 9,
    title: "Activity/Resource Room",
    description:
      "An indoor activity area especially designed to meet the requirements of the pre-primary students is the main hub of learning for toddlers. Apart from the amusement section having slides rockers, bouncies etc., it has various resources to facilitate teaching and learning. Reading corner and story sessions add to create a stimulating child friendly environment.",
    image: "https://placehold.co/570x270",
  },
  {
    id: 10,
    title: "Computer Laboratory",
    description:
      "It is a place with latest broadband equippped computers and is helpful in imparting Computer Education.",
    image: "https://placehold.co/570x270",
  },
];

const Facility = () => {
  return (
    <>
      <Layout>
        <Banner title={"Facilities"} />
        <div className="container mx-auto my-10 px-4 ">
          <h1 className="text-3xl font-bold text-gray-900 underline underline-offset-8 underline-[#a51c30]  mb-5">
            Facilities
          </h1>
          <p className="text-md text-gray-700 text-left">
            Pre Primary Section is the foundation of every child's Basic
            Education. At this stage , the child is introduced to the basic
            skills through Playway Method. THS introduces the child to the joys
            of learning through companionship and recreational activities. Our
            aim is to make the child learn, experiment, play and to gain
            independence. We nourish the child's language and feelings by rich
            imagery of fairy tales, poetry, plays and songs. Individual
            attention is paid to make learning a pleasurable pursuit.
          </p>

          <div className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="p-6 bg-[#213153] text-white shadow-lg flex items-start"
                >
                  <div className="mr-4 text-[#f44336]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{feature.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-md text-gray-700 text-left">
            The Junior School distinguishes itself by providing an academic
            environment that is very active and hands-on to stimulate and
            challenge the students as individuals. It is the aim of the Junior
            School to enable every student to develop in the areas of academics,
            arts, co-curricular activities, community and leadership skills. In
            achieving these aims, the Junior School provides clear standards and
            guidelines in work, dress and behaviour. 
          </p>
          

          {/* <div className="py-12">
            <div className="max-w-6xl grid lg:grid-cols-2 gap-6 lg:gap-12 mx-auto">
              {facilities.map((facility, index) => (
                <div
                  key={facility.id}
                  className="flex flex-col items-start gap-2 mb-8 "
                >
                  <div className="order-1 md:order-none bg-[#213153] p-5 ">
                    <img loading="lazy"
                      src={facility.image}
                      alt={facility.title}
                      className="rounded-lg"
                    />
                  </div>
                  <div className="text-left md:pl-12">
                    <h3 className="text-2xl pt-5 font-['lora'] font-[500]  ">
                      {" "}
                      {facility.title}
                    </h3>
                    <p className="mt-2 text-gray-600">{facility.description}</p>
                    <div className="mt-4">
                      <a href="#" className="inline-block text-gray-900">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 inline-block"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
        </div>
      </Layout>
    </>
  );
};

export default Facility;
