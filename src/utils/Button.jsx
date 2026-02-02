import React from "react";
import { NavLink } from "react-router-dom";

function Button({ title = "title", to }) {
  return (
    <>
      <NavLink to={to}>
        <button
          className="font-sans flex  text-md justify-center gap-2 items-center mx-auto shadow-xl  text-gray-50 bg-[#213153] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#a51c30] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-5 py-2 overflow-hidden border-2  group"
          type="submit"
        >
          {title}
        </button>
      </NavLink>
    </>
  );
}

export default Button;
