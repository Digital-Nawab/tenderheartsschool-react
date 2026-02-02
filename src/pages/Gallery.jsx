import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import { Link } from "react-router-dom";

const Gallery = () => {
  const [galleries, setGalleries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch gallery data from API
  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const response = await axios.get("https://ths.digitalnawab.com/api/gallery");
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

  return (
    <Layout>
      <Banner
        title={"Our Gallery"}
        img={"/assets/banner/gallery.jpg"}
        mob="/assets/banner/galleryMob.jpg"
      />

      <section className="bg-gray-2 flex justify-center my-8 lg:my-[50px]">
        <div className="container p-4">
          <div data-aos="fade-down" className="lg:p-0 p-2 mb-5 lg:mb-[50px]">
            <div className="flex flex-col justify-center items-center gap-1 lg:gap-4">
              <h1 className="font-['lora'] text-2xl lg:text-5xl font-semibold text-[#2f2f2f]">
                Our <span className="font-['lora'] text-[#a51c30]">Gallery</span>
              </h1>
              <p className="lg:text-xl">
                Empowering Minds for a Better Tomorrow
              </p>
            </div>
          </div>
          <div data-aos="fade-down" className="grid gap-1 lg:gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {isLoading ? (
              Array(4).fill().map((_, index) => (
                <div
                  key={index}
                  className="mb-10 overflow-hidden rounded-lg border-2 bg-white shadow-1 dark:bg-dark-2 dark:shadow-card h-[300px] animate-pulse bg-gray-300"
                />
              ))
            ) : (
              galleries.map(({ image, title, slug_url }) => (
                <SingleCard
                  image={`https://ths.digitalnawab.com/${image}`}
                  CardTitle={title}
                  titleHref={`/${slug_url}#gallery`}
                  key={title}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;

const SingleCard = ({ image, CardTitle, titleHref }) => {
  return (
    <Link
      to={titleHref}
      className="mb-0 block text-xl font-semibold text-dark hover:text-primary dark:text-white sm:text-[18px] md:text-xl lg:text-[18px] xl:text-xl 2xl:text-[18px]"
    >
      <div className="mb-10 overflow-hidden rounded-lg border-2 bg-white shadow-1 duration-300 hover:shadow-3 dark:bg-dark-2 dark:shadow-card dark:hover:shadow-3">
        <img loading="lazy" src={image} alt={CardTitle} className="w-full" />
        <div className="p-3 text-center sm:p-9 md:p-3 xl:p-3">
          <h3 className="text-xl">{CardTitle}</h3>
        </div>
      </div>
    </Link>
  );
};