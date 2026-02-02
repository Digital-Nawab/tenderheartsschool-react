import React, { useState } from "react";
import LightGallery from "lightgallery/react";
import { NavLink } from "react-router-dom";

// import styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

// import plugins if you need
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import Button from "../../utils/Button";

function Gallery() {
  const data = {
    name: "Gandhi Jayanti",
    url: "gandhi_jayanti",
    images: [
      {
        src: "/assets/images/gallery/3.webp",
      },
      {
        src: "/assets/images/gallery/4.webp",
      },
      {
        src: "/assets/images/gallery/5.webp",
      },
      {
        src: "/assets/images/gallery/6.webp",
      },
      {
        src: "/assets/images/gallery/1.webp",
      },
      {
        src: "/assets/images/gallery/2.webp",
      },
      // Added more images for the "Load More" functionality
      {
        src: "/assets/images/gallery/4t.webp",
      },
      {
        src: "/assets/images/gallery/6t.webp",
      },
      {
        src: "/assets/images/gallery/9t.webp",
      },
      {
        src: "/assets/images/gallery/8.webp",
      },
      {
        src: "/assets/images/gallery/1t.webp",
      },
      {
        src: "/assets/images/gallery/7.webp",
      },
    ],
  };

  const [visibleImages, setVisibleImages] = useState(6); // Initially show 6 images

  const onInit = () => {
    console.log("lightGallery has been initialized");
    console.log(data);
  };

  const loadMore = () => {
    setVisibleImages((prev) => prev + 6); // Show 6 more images when clicked
  };

  const isEndOfGallery = visibleImages >= data.images.length;

  return (
    <div>
      <div className="p-2">
        <div className="lg:p-0 p-2 mb-2 lg:mb-[50px]">
          <div className="flex flex-col justify-center items-center gap-4">
            <h2 className="text-3xl  xl:text-4xl font-['lora'] font-semibold  text-center">
              Our{" "}
              <span className="text-[#a51c30]  font-['lora'] font-semibold">
                Gallery{" "}
              </span>{" "}
            </h2>
            {/* <h3 className="text-3xl text-[#213153] lg:text-4xl lg:text-left text-center font-['lora'] font-semibold">
              Glimpse of future Kings
            </h3> */}
          </div>
        </div>
        <LightGallery
          onInit={onInit}
          speed={500}
          plugins={[lgThumbnail, lgZoom]}
          elementClassNames="container grid grid-cols-2 md:grid-cols-3 gap-2 lg:gap-7 mx-auto mb-[50px]"
        >
          {data?.images?.slice(0, visibleImages).map((item, index) => {
            console.log(item);
            return (
              <a key={index} href={item?.src} className="group relative  ">
                <img loading="lazy"
                  className="h-auto w-full rounded-xl border border-gray-400 shadow-blue-gray-500"
                  src={item?.src}
                />
              </a>
            );
          })}
        </LightGallery>
        {/* Load More or See More Button */}
        <div className="flex justify-center mt-4">
          {!isEndOfGallery ? (
            <button onClick={loadMore} className="">
              <Button title="Load More" />
            </button>
          ) : (
            <div>
              <Button to="/gallery" title="Discover More" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Gallery;
