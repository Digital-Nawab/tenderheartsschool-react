import React, { useState, useEffect } from "react";
import axios from "axios";
import { NavLink, useLocation, useParams } from "react-router-dom";

// const data = [
//   {
//     title: "CSIR-NBRI Visit",
//     image: "/assets/branch/kursi/csir/1.webp",
//     description: "Class-7 painting competition participants.",
//     route: "csir_nbri_visit",
//   },
//   {
//     title: "Gyan Dairy Visit",
//     image: "/assets/branch/kursi/gyan/1.webp",
//     description: "Class-7 painting competition participants.",
//     route: "gyan_dairy_visit",
//   },
//   {
//     title: "Children's Day ",
//     image: "/assets/branch/kursi/children/1.webp",
//     description: "Class-7 painting competition participants.",
//     route: "children_day",
//   },
//   {
//     title: "Paigam-e-Zindagi Activity ",
//     image: "/assets/branch/kursi/paigam/1.webp",
//     description: "Class-7 painting competition participants.",
//     route: "paigam_e_zindagi",
//   },
//   {
//     title: "Tennis Tournament ",
//     image: "/assets/branch/kursi/tennis/7.webp",
//     description: "Class-7 painting competition participants.",
//     route: "tennis_tournament",
//   },
//   {
//     title: "MICFEST 2024",
//     image: "/assets/branch/kursi/mic/1.webp",
//     description: "Class-7 painting competition participants.",
//     route: "mic_fest",
//   },

//   {
//     title: "Football League 2024",
//     image: "/assets/branch/kursi/footbal/2.webp",
//     description: "Class-1A painting competition winners and participants.",
//     route: "football_league",
//   },
//   {
//     title: "Spoken English Conversation ",
//     image: "/assets/branch/kursi/english/1.webp",
//     description: "Class-2 painting competition participants.",
//     route: "spoken_english",
//   },
//   {
//     title: "Dussehra Celebration",
//     image: "/assets/branch/kursi/dushehra/1.webp",
//     description: "Class-3 painting competition participants.",
//     route: "dussehra_celebration",
//   },
//   {
//     title: "  Gandhi Jayanti",
//     image: "/assets/branch/kursi/gandhi/1.webp",
//     description: "Class-5 painting competition participants.",
//     route: "gandhi_jayanti",
//   },
//   {
//     title: "Independence Day",
//     image: "/assets/branch/kursi/independence/1.webp",
//     description: "Class-4 painting competition participants.",
//     route: "independence_day",
//   },

//   {
//     title: "Shark Tank Activity",
//     image: "/assets/branch/kursi/shark/1.webp",
//     description: "Class-6 painting competition participants.",
//     route: "shark_tank",
//   },
//   {
//     title: "White Colour Day",
//     image: "/assets/branch/kursi/2.webp",
//     route: "white_colour_day",
//   },
// ];

// const galleryData = {
//   ths-international-kursi-road: [
//     {
//       title: "AFS India",
//       image: "/assets/branch/kursi/AFS/2.png",
//       description: "Class-7 painting competition participants.",
//       route: "afs_india",
//     },
//     {
//       title: "Bibliotherapy",
//       image: "/assets/branch/kursi/BIBLIOTHERAPY/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "bibliotherapy",
//     },
//     {
//       title: "Van Mahotsav",
//       image: "/assets/branch/kursi/VanMahotsav/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "van_mahotsav",
//     },
//     {
//       title: "Robotics and AI Workshop",
//       image: "/assets/branch/kursi/Robotics/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "robotics_ai_workshop",
//     },
//     {
//       title: "Potter Day Activity",
//       image: "/assets/branch/kursi/PotterDay/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "potter_day_activity",
//     },
//     {
//       title: "CSIR-NBRI Visit",
//       image: "/assets/branch/kursi/csir/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "csir_nbri_visit",
//     },
//     {
//       title: "Gyan Dairy Visit",
//       image: "/assets/branch/kursi/gyan/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "gyan_dairy_visit",
//     },
//     {
//       title: "Children's Day ",
//       image: "/assets/branch/kursi/children/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "children_day",
//     },
//     {
//       title: "Paigam-e-Zindagi Activity ",
//       image: "/assets/branch/kursi/paigam/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "paigam_e_zindagi",
//     },
//     {
//       title: "Tennis Tournament ",
//       image: "/assets/branch/kursi/tennis/7.webp",
//       description: "Class-7 painting competition participants.",
//       route: "tennis_tournament",
//     },
//     {
//       title: "MICFEST 2024",
//       image: "/assets/branch/kursi/mic/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "mic_fest",
//     },

//     {
//       title: "Football League 2024",
//       image: "/assets/branch/kursi/footbal/2.webp",
//       description: "Class-1A painting competition winners and participants.",
//       route: "football_league",
//     },
//     {
//       title: "Spoken English Conversation ",
//       image: "/assets/branch/kursi/english/1.webp",
//       description: "Class-2 painting competition participants.",
//       route: "spoken_english",
//     },
//     {
//       title: "Dussehra Celebration",
//       image: "/assets/branch/kursi/dushehra/1.webp",
//       description: "Class-3 painting competition participants.",
//       route: "dussehra_celebration",
//     },
//     {
//       title: "  Gandhi Jayanti",
//       image: "/assets/branch/kursi/gandhi/1.webp",
//       description: "Class-5 painting competition participants.",
//       route: "gandhi_jayanti",
//     },
//     {
//       title: "Independence Day",
//       image: "/assets/branch/kursi/independence/1.webp",
//       description: "Class-4 painting competition participants.",
//       route: "independence_day",
//     },

//     {
//       title: "Shark Tank Activity",
//       image: "/assets/branch/kursi/shark/1.webp",
//       description: "Class-6 painting competition participants.",
//       route: "shark_tank",
//     },
//     {
//       title: "White Colour Day",
//       image: "/assets/branch/kursi/2.webp",
//       route: "white_colour_day",
//     },
//   ],
//   jankipuram-branch: [
//     {
//       title: "Children's Day",
//       image: "/assets/branch/janki/childrenJkp/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "childrens_day",
//     },
//     {
//       title: "Dussehra Celebration",
//       image: "/assets/branch/janki/dusehraJkp/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "dussehra_day",
//     },
//     {
//       title: "Education Camp",
//       image: "/assets/branch/janki/educationJkp/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "education_camp",
//     },
//     {
//       title: "Tiny Tots Day",
//       image: "/assets/branch/janki/tinyJkp/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "tiny_tots_day",
//     },
//   ],
//   mahanagar-(senior)-branch: [
//     {
//       title: "Children Day",
//       image: "/assets/branch/sr/children/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "child_day",
//     },
//     {
//       title: "Founders Day",
//       image: "/assets/branch/sr/founder/1.webp",
//       description: "Founders and their contributions.",
//       route: "founders_day",
//     },
//     {
//       title: "Garba Celebration",
//       image: "/assets/branch/sr/garba/1.webp",
//       description: "Garba and cultural dance celebration.",
//       route: "garba_celebration",
//     },
//     {
//       title: "Independence Celebration",
//       image: "/assets/branch/sr/independence/1.webp",
//       description: "Independence Day celebrations.",
//       route: "independence_celebration",
//     },
//     {
//       title: "Student Quiz",
//       image: "/assets/branch/sr/studentDayQuiz/1.webp",
//       description: "Quiz competition among students.",
//       route: "student_quiz",
//     },
//   ],
//   mahanagar-junior-branch: [
//     {
//       title: "Gandhi Jayanti",
//       image: "/assets/branch/jr/gandhiJr/2.webp",
//       description: "Class-7 painting competition participants.",
//       route: "gandhi_day",
//     },
//     {
//       title: "Victory Adventure Camp",
//       image: "/assets/branch/jr/adventureJr/1.webp",
//       description: "Class-7 painting competition participants.",
//       route: "victory_adventure_camp",
//     },
//     {
//       title: "Children Day",
//       image: "/assets/branch/jr/childrenJr/4.webp",
//       description: "Class-7 painting competition participants.",
//       route: "childrens_day",
//     },
//     {
//       title: "Dussehra Celebration",
//       image: "/assets/branch/jr/dusehraJr/3.webp",
//       description: "Class-7 painting competition participants.",
//       route: "dussehra_day",
//     },
//     {
//       title: "First Aid Workshop",
//       image: "/assets/branch/jr/firstAidJr/5.webp",
//       description: "Class-7 painting competition participants.",
//       route: "first_aid_day",
//     },
//     {
//       title: "Founder’s Day",
//       image: "/assets/branch/jr/founderJr/6.webp",
//       description: "Class-7 painting competition participants.",
//       route: "founder_day",
//     },
//     {
//       title: "Independence Day",
//       image: "/assets/branch/jr/independenceJr/4.webp",
//       description: "Class-7 painting competition participants.",
//       route: "independence__day",
//     },
//     {
//       title: "Investiture Ceremony",
//       image: "/assets/branch/jr/InvestitureJr/8.webp",
//       description: "Class-7 painting competition participants.",
//       route: "investiture_day",
//     },
//   ],
// };

function Gallery() {
  const location = useLocation();
  const pathname = location.pathname.slice(1);
  console.log(pathname);
  const [galleries, setGalleries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch gallery data from API
  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const response = await axios.get(
          `https://ths.digitalnawab.com/api/gallery-category/${pathname}`
        );
        setGalleries(response.data); // Store the API response in state
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to fetch gallery data:", error);
        setIsLoading(false);
      }
    };

    fetchGalleries();
  }, []);

  console.log(galleries);
  // const data = galleryData[pathname];

  return (
    <div className="mb-12">
      <div>
        <div data-aos="fade-down" className=" lg:p-0 p-2    mb-[50px]">
          <div className="flex flex-col justify-center items-center  gap-4">
            <h1 className="font-['lora'] font-semibold text-3xl lg:text-5xl text-[#2f2f2f]">
              Campus{" "}
              <span className="font-['lora'] text-[#a51c30]">Gallery</span>
            </h1>
            <p className="lg:text-xl">
              Showcasing our students' creativity and talent.
            </p>
          </div>
        </div>
        <div className="grid lg:grid-cols-4 gap-8">
          {galleries?.map((item, index) => {
            // console.log(item);
            return (
              <>
                <NavLink data-aos="fade-down" to={`/gallery/${item?.url
}`}>
                  <img loading="lazy" src={`https://ths.digitalnawab.com/${item?.image}`} alt="" />
                  <div className="bg-[#213153] text-white text-center p-2">
                    <h1 className="text-lg font-['lora']">{item?.title}</h1>
                  </div>
                </NavLink>
              </>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Gallery;
