import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../layout/Layout";
import Banner from "../utils/Banner";
import { NavLink } from "react-router-dom";

const Notices = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    // Fetch notice data using Axios
    axios
      .get("https://ths.digitalnawab.com/api/notice")
      .then((response) => {
        setNotices(response.data); // Store the API response in state
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching notice data:", error);
        setIsLoading(false); // Stop loading even if there's an error
      });
  }, []);

  return (
    <Layout>
      <Banner
        title={"Notices"}
        img={"/assets/banner/notice.jpg"}
        mob="/assets/banner/noticeMob.jpg"
      />
      <div className="w-full px-4 my-[50px]">
        <div className="container mx-auto px-4">
          <h1
            data-aos="fade-down"
            className="font-['lora'] text-2xl lg:text-5xl font-semibold text-[#2f2f2f]"
          >
            Latest <span className="font-['lora'] text-[#a51c30]">Notices</span>
          </h1>
          <div className="overflow-x-auto my-6">
            {isLoading ? (
              <div className="min-w-full h-[200px] animate-pulse bg-gray-300 rounded"></div>
            ) : (
              <table className="min-w-full table-auto border-collapse">
                <tbody className="bg-white divide-y divide-gray-300">
                  {notices.length > 0 ? (
                    notices.map((notice, index) => (
                      <tr key={notice.id}>
                        <td className="w-5 pl-4">{index + 1}</td>
                        <td
                          data-aos="fade-down"
                          className="px-6 py-4 text-sm text-gray-900"
                        >
                          <NavLink
                            to={notice.url}
                            target="_blank"
                            className="text-md lg:text-base font-normal"
                          >
                            <h1 className="font-semibold hover:ps-4 transition-all">
                              {notice.title}
                            </h1>
                            <p className="hover:ps-4 transition-all">
                              {notice.description}
                            </p>
                          </NavLink>
                          <div className="flex items-center text-gray-800 pt-3">
                            <img
                              loading="lazy"
                              src="https://cdn0.iconfinder.com/data/icons/small-n-flat/24/678116-calendar-512.png"
                              alt="calendar icon"
                              className="w-5 h-5 mr-2"
                              style={{ width: "20px", height: "20px" }}
                            />
                            {new Date(notice.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "2-digit",
                            })}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="px-6 py-4 text-center text-gray-900">
                        No notices available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Notices;