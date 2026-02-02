import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../layout/Layout";

function Result() {
  const [isLoading, setIsLoading] = useState(true);
  const [resultData, setResultData] = useState(null);

  useEffect(() => {
    // Fetch result data using Axios
    axios
      .get("https://ths.digitalnawab.com/api/result")
      .then((response) => {
        setResultData(response.data[0]); // Store the first item of the API response

        // Preload the image
        const img = new Image();
        img.src = response.data[0].image;
        img.onload = () => setIsLoading(false);
        img.onerror = () => setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching result data:", error);
        setIsLoading(false); // Stop loading even if there's an error
      });
  }, []);

  return (
    <Layout>
      <div className="w-full px-4 py-8">
        {isLoading ? (
          <div className="w-full h-[60vh] max-w-5xl mx-auto animate-pulse bg-gray-300 rounded shadow-md"></div>
        ) : (
          resultData && (
            <>
              <h3 className="text-center text-2xl md:text-3xl font-bold mb-6">
                {resultData.title}
              </h3>

             
              {/* Display image (responsive) */}
              <img
                src={`https://ths.digitalnawab.com/${resultData.image}`}
                alt={resultData.title}
                className="w-full h-auto max-w-5xl mx-auto rounded shadow-md object-contain"
              />
            </>
          )
        )}
      </div>
    </Layout>
  );
}

export default Result;