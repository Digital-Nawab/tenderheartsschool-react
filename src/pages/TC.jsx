import React, { useState } from 'react';
import axios from 'axios';
import Layout from '../layout/Layout';
import Banner from '../utils/Banner';

function Tc() {
  const [studentId, setStudentId] = useState('');
  const [tcImage, setTcImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
    const [img, setimg] = useState('');

  const fetchTC = async () => {
    if (!studentId.trim()) {
      setError('Please enter a valid student ID');
      return;
    }

    setLoading(true);
    setError('');
    setTcImage('');

    try {
      const response = await axios.get(
        `https://ths.digitalnawab.com/api/student-tc/${studentId}`,
        { responseType: 'json' }
      );

      setTcImage(`https://ths.digitalnawab.com/${response.data.image}`);
      console.log(response.data)

      setimg(`https://ths.digitalnawab.com/${response.data.image}`)
      const imageUrl = URL.createObjectURL(response.data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? 'TC not found for this ID'
          : 'Failed to fetch TC. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchTC();
  };

  return (
    <Layout>
        <Banner
        title={"Transfer Certificate"}
        
        img={"/assets/banner/tc.jpg"}
        mob="/assets/banner/srabout.webp"
      />
      {/* Full-width Banner */}
      

      {/* Main Content */}
      <div className="min-h-[50vh] bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 -mt-12">
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 mt-12">
          <h2 className="text-2xl font-semibold text-center text-indigo-700 mb-6">
            Get Student Transfer Certificate (TC)
          </h2>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="Enter Student Serial Number"
                className="flex-1 px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-lg transition duration-200 shadow-md"
              >
                {loading ? 'Loading...' : 'Get TC'}
              </button>
            </div>
          </form>

          {/* Error Message */}
         

          {/* TC Image Display */}
          {tcImage ? (
            <div className="mt-8 border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-gray-50">
              <img
                src={tcImage}
                alt="Student Transfer Certificate"
                className="w-full h-auto object-contain max-h-screen"
              />
            </div>
          )
        : error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-center">
              {error}
            </div>
          )
        }

          {/* Download Button */}
          {tcImage && (
            <div className="mt-6 text-center">
              <a
                href={img}
                download={`TC_${studentId}.jpg`}
                className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Download TC
              </a>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Tc;