import React from "react";
import { NavLink } from "react-router-dom";

const ThankYouPage = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-blue-50">
      <div className="bg-white flex flex-col  p-8 rounded-2xl shadow-md text-center max-w-md">
        <h1 className="text-3xl font-bold text-blue-900">Thank You</h1>
        <p className="text-gray-900 mt-2">
          Your enquiry has been successfully recorded. Our counsellor will
          contact you shortly.
        </p>
        <NavLink
          to="/"
          className="mt-4 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-900 transition"
        >
          Go To Main Website
        </NavLink>
      </div>
    </div>
  );
};

export default ThankYouPage;
