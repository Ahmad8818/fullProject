import React from 'react'

const HomeSlideSkeleton = () => {
  return (
   <>
   <div className="  !py-4 !border-none">
  <div className="container shadow-md">
    <div className="flex gap-4 overflow-hidden">
      {[1,2,3].map((i) => (
        <div 
          key={i}
          className="w-full h-[15vh] sm:h-[25vh] md:h-[30vh] lg:h-[65vh]  max-h-[65vh] flex items-center justify-center animate-pulse flex-shrink-0"
        >
          <div className="w-full h-full bg-gray-300 dark:bg-gray-700 
            rounded-md lg:rounded-[20px]">
                <div className="flex items-center !mt-0 justify-center w-full h-full bg-gray-300 rounded-sm  dark:bg-gray-700">
        <svg className="w-[5vh] sm:w-[10vh] md:w-[15vh] lg:w-[20vh] h-[5vh]  sm:h-[10vh] md:h-[15vh] lg:h-[20vh] text-gray-200 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 18">
            <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z"/>
        </svg>
    </div>
            </div>
        </div>
      ))}
    </div>
  </div>
</div>

   </>
  )
}

export default HomeSlideSkeleton