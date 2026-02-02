import React from "react";
import { FaCheck, FaPencilAlt } from "react-icons/fa";

function Bullet({ bullet = "bullet point here" }) {
  return (
    <div className="flex items-center gap-3">
      <div>
        <FaCheck fill="#b71c1c" />
      </div>
      <p className="text-gray-700 text-sm">{bullet}</p>
    </div>
  );
}

export default Bullet;
