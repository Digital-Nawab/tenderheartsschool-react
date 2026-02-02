import React, { useState, useEffect } from "react";
import axios from "axios";
import { SlideshowLightbox } from "lightbox.js-react";
import "lightbox.js-react/dist/index.css";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";

import LightGallery from "lightgallery/react";

// import styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

// import plugins if you need
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import { useParams } from "react-router-dom";
import BranchLayout from "../layout/BranchLayout";

const GalleryDetail = ({ branchName }) => {
  const { url } = useParams();
  console.log(url);

  const branchImages = [
    {
      name: "CSIR-NBRI Visit",
      url: "csir_nbri_visit",
      images: [
        {
          src: "/assets/branch/kursi/csir/1.webp",
        },
        {
          src: "/assets/branch/kursi/csir/2.webp",
        },
        {
          src: "/assets/branch/kursi/csir/3.webp",
        },
        {
          src: "/assets/branch/kursi/csir/4.webp",
        },
        {
          src: "/assets/branch/kursi/csir/5.webp",
        },
        {
          src: "/assets/branch/kursi/csir/6.webp",
        },
        {
          src: "/assets/branch/kursi/csir/7.webp",
        },
      ],
    },
    {
      name: "Gyan Dairy Visit",
      url: "gyan_dairy_visit",
      images: [
        {
          src: "/assets/branch/kursi/gyan/1.webp",
        },
        {
          src: "/assets/branch/kursi/gyan/2.webp",
        },
        {
          src: "/assets/branch/kursi/gyan/3.webp",
        },
        {
          src: "/assets/branch/kursi/gyan/4.webp",
        },
        {
          src: "/assets/branch/kursi/gyan/5.webp",
        },
        {
          src: "/assets/branch/kursi/gyan/6.webp",
        },
        {
          src: "/assets/branch/kursi/gyan/7.webp",
        },
        {
          src: "/assets/branch/kursi/gyan/8.webp",
        },
      ],
    },
    {
      name: "Children Day",
      url: "children_day",
      images: [
        {
          src: "/assets/branch/kursi/children/1.webp",
        },
        {
          src: "/assets/branch/kursi/children/2.webp",
        },
        {
          src: "/assets/branch/kursi/children/3.webp",
        },
        {
          src: "/assets/branch/kursi/children/4.webp",
        },
        {
          src: "/assets/branch/kursi/children/5.webp",
        },
        {
          src: "/assets/branch/kursi/children/6.webp",
        },
      ],
    },
    {
      name: "Paigam-e-Zindagi Activity ",
      url: "paigam_e_zindagi",
      images: [
        {
          src: "/assets/branch/kursi/paigam/1.webp",
        },
        {
          src: "/assets/branch/kursi/paigam/2.webp",
        },
        {
          src: "/assets/branch/kursi/paigam/3.webp",
        },
        {
          src: "/assets/branch/kursi/paigam/4.webp",
        },
        {
          src: "/assets/branch/kursi/paigam/5.webp",
        },
      ],
    },
    {
      name: "Tennis Tournament ",
      url: "tennis_tournament",
      images: [
        {
          src: "/assets/branch/kursi/tennis/1.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/2.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/3.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/4.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/5.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/11.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/12.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/6.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/7.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/8.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/9.webp",
        },
        {
          src: "/assets/branch/kursi/tennis/10.webp",
        },
      ],
    },
    {
      name: "White Colour Day",
      url: "white_colour_day",
      images: [
        {
          src: "/assets/branch/kursi/1.webp",
        },
        {
          src: "/assets/branch/kursi/2.webp",
        },
        {
          src: "/assets/branch/kursi/3.webp",
        },
        {
          src: "/assets/branch/kursi/4.webp",
        },
        {
          src: "/assets/branch/kursi/5.webp",
        },
        {
          src: "/assets/branch/kursi/6.webp",
        },
        {
          src: "/assets/branch/kursi/7.webp",
        },
      ],
    },
    {
      name: "Football League 2024",
      url: "football_league",
      images: [
        {
          src: "/assets/branch/kursi/footbal/1.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/2.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/3.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/4.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/5.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/6.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/7.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/8.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/9.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/10.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/11.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/12.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/13.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/14.webp",
        },
        {
          src: "/assets/branch/kursi/footbal/15.webp",
        },
      ],
    },
    {
      name: "Spoken English Conversation and Discipline",
      url: "spoken_english",
      images: [
        {
          src: "/assets/branch/kursi/english/1.webp",
        },
        {
          src: "/assets/branch/kursi/english/2.webp",
        },
        {
          src: "/assets/branch/kursi/english/3.webp",
        },
        {
          src: "/assets/branch/kursi/english/4.webp",
        },
        {
          src: "/assets/branch/kursi/english/5.webp",
        },
        {
          src: "/assets/branch/kursi/english/6.webp",
        },
        {
          src: "/assets/branch/kursi/english/7.webp",
        },
        {
          src: "/assets/branch/kursi/english/8.webp",
        },
        {
          src: "/assets/branch/kursi/english/9.webp",
        },
        {
          src: "/assets/branch/kursi/english/10.webp",
        },
        {
          src: "/assets/branch/kursi/english/11.webp",
        },
        {
          src: "/assets/branch/kursi/english/12.webp",
        },
        {
          src: "/assets/branch/kursi/english/13.webp",
        },
        {
          src: "/assets/branch/kursi/english/14.webp",
        },
      ],
    },
    {
      name: "Dussehra Celebration",
      url: "dussehra_celebration",
      images: [
        {
          src: "/assets/branch/kursi/dushehra/1.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/2.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/3.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/4.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/5.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/6.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/7.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/8.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/9.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/10.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/11.webp",
        },
        {
          src: "/assets/branch/kursi/dushehra/12.webp",
        },
      ],
    },
    {
      name: "Independence Day",
      url: "independence_day",
      images: [
        {
          src: "/assets/branch/kursi/independence/1.webp",
        },
        {
          src: "/assets/branch/kursi/independence/2.webp",
        },
        {
          src: "/assets/branch/kursi/independence/3.webp",
        },
        {
          src: "/assets/branch/kursi/independence/4.webp",
        },
        {
          src: "/assets/branch/kursi/independence/5.webp",
        },
        {
          src: "/assets/branch/kursi/independence/6.webp",
        },
        {
          src: "/assets/branch/kursi/independence/7.webp",
        },
        {
          src: "/assets/branch/kursi/independence/8.webp",
        },
        {
          src: "/assets/branch/kursi/independence/9.webp",
        },
        {
          src: "/assets/branch/kursi/independence/10.webp",
        },
        {
          src: "/assets/branch/kursi/independence/11.webp",
        },
        {
          src: "/assets/branch/kursi/independence/12.webp",
        },
      ],
    },
    {
      name: "Mic Fest",
      url: "mic_fest",
      images: [
        {
          src: "/assets/branch/kursi/mic/1.webp",
        },
        {
          src: "/assets/branch/kursi/mic/2.webp",
        },
        {
          src: "/assets/branch/kursi/mic/3.webp",
        },
        {
          src: "/assets/branch/kursi/mic/4.webp",
        },
        {
          src: "/assets/branch/kursi/mic/5.webp",
        },
        {
          src: "/assets/branch/kursi/mic/6.webp",
        },
        {
          src: "/assets/branch/kursi/mic/7.webp",
        },
        {
          src: "/assets/branch/kursi/mic/8.webp",
        },
        {
          src: "/assets/branch/kursi/mic/9.webp",
        },
        {
          src: "/assets/branch/kursi/mic/10.webp",
        },
        {
          src: "/assets/branch/kursi/mic/11.webp",
        },
        {
          src: "/assets/branch/kursi/mic/12.webp",
        },
      ],
    },
    {
      name: "Shark Tank Activity",
      url: "shark_tank",
      images: [
        {
          src: "/assets/branch/kursi/shark/1.webp",
        },
        {
          src: "/assets/branch/kursi/shark/2.webp",
        },
        {
          src: "/assets/branch/kursi/shark/3.webp",
        },
        {
          src: "/assets/branch/kursi/shark/4.webp",
        },
        {
          src: "/assets/branch/kursi/shark/5.webp",
        },
        {
          src: "/assets/branch/kursi/shark/6.webp",
        },
        {
          src: "/assets/branch/kursi/shark/7.webp",
        },
        {
          src: "/assets/branch/kursi/shark/8.webp",
        },
      ],
    },
    {
      name: "Gandhi Jayanti",
      url: "gandhi_jayanti",
      images: [
        {
          src: "/assets/branch/kursi/gandhi/1.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/2.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/3.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/4.webp",
        },

        {
          src: "/assets/branch/kursi/gandhi/6.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/7.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/8.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/9.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/10.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/11.webp",
        },
        {
          src: "/assets/branch/kursi/gandhi/12.webp",
        },
      ],
    },
    {
      name: "Adventure",
      url: "victory_adventure_camp",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/adventureJr/${index + 1}.webp`,
      })),
    },
    {
      name: "Children's Day",
      url: "childrens_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/childrenJr/${index + 1}.webp`,
      })),
    },
    {
      name: "Dussehra",
      url: "dussehra_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/dusehraJr/${index + 1}.webp`,
      })),
    },
    {
      name: "First Aid",
      url: "first_aid_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/firstAidJr/${index + 1}.webp`,
      })),
    },
    {
      name: "Founder Day",
      url: "founder_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/founderJr/${index + 1}.webp`,
      })),
    },
    {
      name: "Gandhi Jayanti",
      url: "gandhi_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/gandhiJr/${index + 1}.webp`,
      })),
    },
    {
      name: "Independence Day",
      url: "independence__day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/independenceJr/${index + 1}.webp`,
      })),
    },
    {
      name: "Investiture",
      url: "investiture_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/InvestitureJr/${index + 1}.webp`,
      })),
    },

    {
      title: "Children's Day",
      url: "childrens_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/janki/childrenJkp/${index + 1}.webp`,
      })),
    },
    {
      title: "Dussehra Celebration",
      url: "dussehra_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/janki/dusehraJkp/${index + 1}.webp`,
      })),
    },
    {
      title: "Education Camp",
      url: "education_camp",
      images: Array.from({ length: 5 }, (_, index) => ({
        src: `/assets/branch/janki/educationJkp/${index + 1}.webp`,
      })),
    },
    {
      title: "Tiny Tots Day",
      url: "tiny_tots_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/janki/tinyJkp/${index + 1}.webp`,
      })),
    },
    {
      title: "Children Day",
      url: "child_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/sr/children/${index + 1}.webp`,
      })),
    },
    {
      title: "Founders Day",
      url: "founders_day",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/sr/founder/${index + 1}.webp`,
      })),
    },
    {
      title: "Garba Celebration",
      url: "garba_celebration",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/sr/garba/${index + 1}.webp`,
      })),
    },
    {
      title: "Independence Celebration",
      url: "independence_celebration",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/sr/independence/${index + 1}.webp`,
      })),
    },
    {
      title: "Student Quiz",
      url: "student_quiz",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/sr/studentDayQuiz/${index + 1}.webp`,
      })),
    },
    {
      title: "Potter Day Activity",
      url: "potter_day_activity",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/kursi/PotterDay/${index + 1}.webp`,
      })),
    },
    {
      title: "Robotics and AI Workshop",
      url: "robotics_ai_workshop",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/kursi/Robotics/${index + 1}.webp`,
      })),
    },
    {
      title: "Van Mahotsav",
      url: "van_mahotsav",
      images: Array.from({ length: 5 }, (_, index) => ({
        src: `/assets/branch/kursi/VanMahotsav/${index + 1}.webp`,
      })),
    },
    {
      title: "BIBLIOTHERAPY",
      url: "bibliotherapy",
      images: Array.from({ length: 7 }, (_, index) => ({
        src: `/assets/branch/kursi/BIBLIOTHERAPY/${index + 1}.webp`,
      })),
    },
    {
      title: "Fire Drill Activity",
      url: "fire_drill_activity",
      images: Array.from({ length: 9 }, (_, index) => ({
        src: `/assets/branch/jr/fireDrill/${index + 1}.jpg`,
      })),
    },
    {
      title: "Fire Drill Activity",
      url: "bibliotherapy_day",
      images: Array.from({ length: 4 }, (_, index) => ({
        src: `/assets/branch/janki/Bibliotherapy/${index + 1}.webp`,
      })),
    },
    {
      title: "AFS India",
      url: "afs_india",
      images: Array.from({ length: 2 }, (_, index) => ({
        src: `/assets/branch/kursi/AFS/${index + 1}.png`,
      })),
    },
  ];

    const [galleries, setGalleries] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
  
    // Fetch gallery data from API
    useEffect(() => {
      const fetchGalleries = async () => {
        try {
          const response = await axios.get("https://ths.digitalnawab.com/api/category-gallery/"+url);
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

  const filteredBranch = branchImages.find((branch) => branch.url === url);
  // console.log(filteredBranch);
  if (!galleries) {
    return (
      <Layout>
        <div className="lg:my-[100px] my-[50px]">
          <h1 className="text-3xl font-bold text-center">
            No images found for this branch
          </h1>
        </div>
      </Layout>
    );
  }

  const onInit = () => {
    console.log("lightGallery has been initialized");
  };

  const images = branchImages[branchName] || [];
  console.log(images);
  return (
    <Layout>
      {/* <Banner
        title={"Gallery Detail"}
        // subtext={
        //     "Our mission is to prepare education leaders and innovators who will change the world by expanding opportunities and outcomes for learners everywhere."
        // }
      /> */}
      <div className=" lg:p-0 p-2    my-[50px]">
        <div className="flex flex-col justify-center items-center  gap-4">
          <h1 className="font-['lora']  capitalize text-2xl lg:text-4xl font-semibold text-[#2f2f2f]">
            {url.replace(/_/g, " ")}{" "}
            <span className="font-['lora'] text-[#a51c30]">Gallery</span>
          </h1>
          <p className="lg:text-xl">Empowering Minds for a Better Tomorrow</p>
        </div>
      </div>

      <div className="p-2">
        <LightGallery
          onInit={onInit}
          speed={500}
          plugins={[lgThumbnail, lgZoom]}
          elementClassNames="container grid grid-cols-2 md:grid-cols-4 gap-4 mx-auto mb-[50px]"
        >
          {galleries?.map((item, index) => {
            return (
              <>
                <a href={`https://ths.digitalnawab.com/${item?.image}`} key={index} className="group relative">
                  <img loading="lazy"
                    className=" rounded-lg w-[320px] h-[200px] object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                    src={`https://ths.digitalnawab.com/${item?.image}`}
                    alt={item?.title}
                  />
                </a>
              </>
            );
          })}
        </LightGallery>
      </div>
    </Layout>
  );
};
export default GalleryDetail;