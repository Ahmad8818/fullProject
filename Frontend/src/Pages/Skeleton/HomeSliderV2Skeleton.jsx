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
          <div className="w-full flex items-center justify-center h-[60vh] lg:h-full bg-gray-300 animate-pulse rounded-xl">
              <svg
  className="
    w-[20vw] h-[20vw]        /* Base size relative to viewport */
    sm:w-[10vw] sm:h-[10vw]  /* Small screens */
    md:w-[6vw] md:h-[6vw]    /* Medium screens */
    lg:w-[10vw] lg:h-[10vw]    /* Large screens */
    xl:w-[10vw] xl:h-[10vw]    /* Extra large screens */
    text-gray-200 dark:text-gray-600
  "
  aria-hidden="true"
  xmlns="http://www.w3.org/2000/svg"
  fill="currentColor"
  viewBox="0 0 20 18"
>
  <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z"/>
</svg>

          </div>
        </div>

        {/* RIGHT SIDE (Banner Skeletons — only for large screens) */}
        {context?.windowWidth > 992 && (
          <div className="part2 w-[30%] flex flex-col justify-between gap-4">

            {/* Banner Box #1 */}
            <div className="w-full flex items-center justify-center h-[34vh] bg-gray-300 rounded-xl animate-pulse">
              <svg class="w-[5vh] sm:w-[10vh] md:w-[15vh] lg:w-[20vh] h-[5vh]  sm:h-[10vh] md:h-[15vh] lg:h-[20vh] text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 18">
            <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z"/>
        </svg>
            </div>

            {/* Banner Box #2 */}
            <div className="w-full flex items-center justify-center h-[34vh] bg-gray-300 rounded-xl animate-pulse">
              <svg class="w-[5vh] sm:w-[10vh] md:w-[15vh] lg:w-[20vh] h-[5vh]  sm:h-[10vh] md:h-[15vh] lg:h-[20vh] text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 18">
            <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z"/>
        </svg>
            </div>

          </div>
        )}

      </div>
  );
};

export default HomeSliderV2Skeleton;
