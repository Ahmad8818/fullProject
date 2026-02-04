import React from 'react'

export const CustomButton = ({ text = "Back To List", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="relative flex items-center gap-1.5 px-5 py-3 rounded-xl cursor-pointer text-white text-base font-medium 
                 bg-gradient-to-r from-[#5bfcc4] via-[#f593e4] to-[#71a4f0] 
                 shadow-[inset_0_0_5px_#ffffffa9,inset_0_35px_30px_#000,0_5px_10px_#000000cc]
                 before:absolute before:inset-0 before:m-auto before:rounded-xl 
                 before:bg-[conic-gradient(#00000000_80deg,#40baf7,#f34ad7,#5bfcc4,#00000000_280deg)]
                 before:z-[-1] hover:before:blur-[15px] active:before:blur-[5px] active:before:translate-y-[1px]
                 active:shadow-[inset_0_0_5px_#ffffffa9,inset_0_35px_30px_#000] active:mt-[3px]
                 transition-all duration-300 ease-in-out"
    >
      <svg viewBox="0 0 24 24" height="24" width="24" xmlns="http://www.w3.org/2000/svg" className="fill-current">
        <g fill="none">
          <path d="m12.594 23.258l-.012.002l-.071.035l-.02.004l-.014-.004l-.071-.036q-.016-.004-.024.006l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.016-.018m.264-.113l-.014.002l-.184.093l-.01.01l-.003.011l.018.43l.005.012l.008.008l.201.092q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.003-.011l.018-.43l-.003-.012l-.01-.01z"/>
          <path d="M9.107 5.448c.598-1.75 3.016-1.803 3.725-.159l.06.16l.807 2.36a4 4 0 0 0 2.276 2.411l.217.081l2.36.806c1.75.598 1.803 3.016.16 3.725l-.16.06l-2.36.807a4 4 0 0 0-2.412 2.276l-.081.216l-.806 2.361c-.598 1.75-3.016 1.803-3.724.16l-.062-.16l-.806-2.36a4 4 0 0 0-2.276-2.412l-.216-.081l-2.36-.806c-1.751-.598-1.804-3.016-.16-3.724l.16-.062l2.36-.806A4 4 0 0 0 8.22 8.025l.081-.216zM11 6.094l-.806 2.36a6 6 0 0 1-3.49 3.649l-.25.091l-2.36.806l2.36.806a6 6 0 0 1 3.649 3.49l.091.25l.806 2.36l.806-2.36a6 6 0 0 1 3.49-3.649l.25-.09l2.36-.807l-2.36-.806a6 6 0 0 1-3.649-3.49l-.09-.25zM19 2a1 1 0 0 1 .898.56l.048.117l.35 1.026l1.027.35a1 1 0 0 1 .118 1.845l-.118.048l-1.026.35l-.35 1.027a1 1 0 0 1-1.845.117l-.048-.117l-.35-1.026l-1.027-.35a1 1 0 0 1-.118-1.845l.118-.048l1.026-.35l.35-1.027A1 1 0 0 1 19 2" fill="currentColor"/>
        </g>
      </svg>
      {text}
    </button>
  )
}
export const GoBackButton = ({ text = "Back To List", onClick }) => {
  return (
<button
onClick={onClick}
  class="bg-white text-center w-48 rounded-2xl h-12 relative text-black text-lg font-semibold group"
  type="button"
>
  <div
    class="bg-[#2B7FFF]  rounded-xl h-10 w-1/4 flex items-center justify-center absolute left-1 top-[4px] group-hover:w-[184px] z-10 duration-500"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      height="25px"
      width="25px"
    >
      <path
        d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
        fill="#000000"
      ></path>
      <path
        d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
        fill="#000000"
      ></path>
    </svg>
  </div>
  <p class="translate-x-4">{text}</p>
</button>

  )
}

export const GoogleBtn = ({ text = "continue with Google", onClick }) => {

  return (
<button 
onClick={onClick}
className=" w-full flex justify-center  items-center gap-3 px-6 py-3 
text-sm font-bold  uppercase text-center text-[#41403F] bg-white
 border border-black/25 rounded-md cursor-pointer
  transition-transform duration-600 ease-in-out hover:scale-[1.02]">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 262" className="h-6 w-6">
    <path fill="#4285F4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"></path>
    <path fill="#34A853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"></path>
    <path fill="#FBBC05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"></path>
    <path fill="#EB4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"></path>
  </svg>
 {text}
</button>


  )
}

export const AddButton2 = ({ text = "continue with Google", onClick }) => {

  return (
<button
  onClick={onClick}
  className="
    relative w-[120px] h-[60px]
    flex items-center justify-center
    text-sm font-bold uppercase text-white
    bg-[#111215]
    cursor-pointer
    overflow-hidden
    rounded-[0.875em]
    transition-transform duration-300
    hover:scale-[1.02]
    group
  "
  style={{
    clipPath:
      "path('M 90 0 C 115 0 120 5 120 30 C 120 55 115 60 90 60 L 30 60 C 5 60 0 55 0 30 C 0 5 5 0 30 0 Z')",
  }}
>
  {/* SPIN BACKGROUNDS */}
  <span className="absolute inset-0 -z-20 opacity-50 group-hover:opacity-100 transition">
    <span className="absolute inset-[-150%] animate-[spinGlow_8s_cubic-bezier(0.56,0.15,0.28,0.86)_infinite]" />
  </span>

  {/* INNER GLOW */}
  <span className="absolute inset-[-2px] -z-10 blur-sm bg-gradient-to-r from-[#fc9] via-transparent to-[#9cf]" />

  {/* BUTTON TEXT */}
  {text}
</button>



  )
}


export const AddButton = ({ text = "Add Product", onClick }) => {

  return (
<button
  onClick={onClick}
  className="
    relative
    w-[10em] h-[3em]
    text-[16px] font-bold text-black
    border-[3px] border-ridge border-[#149CEA]
    rounded-[0.3em]
    bg-transparent
    cursor-pointer
    transition-all duration-1000
    hover:shadow-[inset_0px_0px_25px_#1479EA]

    before:content-['']
    before:absolute
    before:top-[80%]
    before:left-[3%]
    before:w-[95%]
    before:h-[40%]
    before:bg-[#F3F4F6]
    before:transition-all before:duration-500
    before:origin-center

    after:content-['']
    after:absolute
    after:top-[-10px]
    after:left-[3%]
    after:w-[95%]
    after:h-[40%]
    after:bg-[#F3F4F6]
    after:transition-all after:duration-500
    after:origin-center

    hover:before:scale-0
    hover:after:scale-0
  "
>
  {text}
</button>




  )
}