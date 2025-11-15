import React, { useContext } from "react";
import { myContext } from "../../App";

const HomeSliderV2Skeleton = () => {
  const context = useContext(myContext);

  return (
      <div className="container flex gap-1 lg:gap-5 lg:h-[72vh]">

        {/* LEFT SIDE (Main Slider Skeleton) */}
        <div
          className={`part1 ${
            context?.windowWidth < 992 ? "w-[100%]" : "w-[70%]"
          } bg-white`}
        >
          <div className="w-full h-[60vh] lg:h-full bg-gray-300 animate-pulse rounded-xl"></div>
        </div>

        {/* RIGHT SIDE (Banner Skeletons — only for large screens) */}
        {context?.windowWidth > 992 && (
          <div className="part2 w-[30%] flex flex-col justify-between gap-4">

            {/* Banner Box #1 */}
            <div className="w-full h-[34vh] bg-gray-300 rounded-xl animate-pulse"></div>

            {/* Banner Box #2 */}
            <div className="w-full h-[34vh] bg-gray-300 rounded-xl animate-pulse"></div>

          </div>
        )}

      </div>
  );
};

export default HomeSliderV2Skeleton;
