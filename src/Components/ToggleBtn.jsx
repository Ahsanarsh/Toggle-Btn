import "../index.css";
import { FaRegMoon } from "react-icons/fa";
import { MdOutlineWbSunny } from "react-icons/md";

import React, { useState } from "react";

const ToggleBtn = () => {
  const [isOn, setIsOn] = useState(false);

  const handleToggleClick = () => {
    setIsOn(!isOn);
  };
  return (
    <>
      <div
        onClick={handleToggleClick}
        className="flex justify-center items-center h-screen"
      >
        <div
          className={`w-36 bg-gray-300 rounded-full p-2 border-2 border-gray-500 ${
            isOn ? "bg-green-500" : "bg-red-500"
          }`}
        >
          <div
            className={`flex text-2xl bg-gray-300 text-white w-16 h-16 justify-center items-center rounded-full border-2 border-white cursor-pointer ${
              isOn
                ? "bg-green-500 font-medium transition-transform duration-500 transform translate-x-[61px]"
                : "bg-red-500 font-medium transition-transform duration-500 transform translate-x-0"
            }`}
          >
            <span>{isOn ? <MdOutlineWbSunny /> : <FaRegMoon />}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ToggleBtn;
