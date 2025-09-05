import React from 'react'
//  const percentage = "90" ;
// const Progress = ({percentage=10 ,data=0}) => {
//   return (
//     <div>
//                 <div class="relative">
//                       {/* <svg class="w-32 h-32 -mb-14 rotate-180" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
 
//                         <circle cx="18" cy="18" r="16" fill="none" class="stroke-current text-[#243445] dark:text-[#243445]" stroke-width="4" stroke-dasharray="50 100" stroke-linecap="round"></circle>
 
 
//                         <circle
//                           cx="18"
//                           cy="18"
//                           r="16"
//                           fill="none"
//                           class="stroke-current"
//                           stroke-width="4"
//                           stroke-dasharray={
//                                 `${percentage? percentage/2: "50"} 100`
                             
//                           }
//                           stroke-linecap="round"
//                           style={{ stroke: 'url(#speedometerGradient)' }}
//                         ></circle>
//                         <defs>
//                           <linearGradient id="speedometerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                             <stop offset="0%" stop-color="#1DCDFE" />
//                             <stop offset="50%" stop-color="#69CCB0" />
//                             <stop offset="100%" stop-color="#7FF2C3" />
//                           </linearGradient>
//                         </defs>
//                       </svg> */}
//                          <div className="absolute w-40 h-40 rounded-full border-[10px] border-gray-800 top-0 left-0"></div>

// {/* Progress Semi-Circle */}
// <div
//   className="absolute w-40 h-40 rounded-full border-[10px] border-transparent border-t-cyan-400 border-l-cyan-400 top-0 left-0"
//   style={{
//     transform: `rotate(${((180 * (percentage-75)) / 100)}deg)`,
//     transition: "transform 0.3s ease",
//   }}
// ></div>
                    
//                       <div class="absolute top-15 start-1/2 transform -translate-x-1/2 text-center">
//                         {/* <img
//                           src="/dail.svg"
//                           alt="dail"
//                           class="w-12 h-12"
//                           style={{
                           
//                                 transform: "rotateZ(124deg)"
//                           }}
//                         /> */}
//                         {data}
//                       </div>
//                     </div>
//     </div>
//   )
// }

// const Progress = ({ percentage = 50, data = "50%" }) => {
//   return (
//     <div className="relative w-40 h-20 overflow-hidden">
//       {/* Background Circle */}
//       <div className="absolute w-40 h-40 rounded-full border-[10px] border-gray-600 top-0 left-0"></div>

//       {/* Progress Semi-Circle */}
//       <div
//         className="absolute w-40 h-40 rounded-full border-[10px] border-transparent border-t-cyan-400 border-l-cyan-400 top-0 left-0"
//         style={{
//           transform: `rotate(${((180 * (percentage-75)) / 100)}deg)`,
//           transition: "transform 0.3s ease",
//         }}
//       ></div>

//       {/* Center Text */}
//       <div className="absolute w-full text-center top-8 text-xl font-bold text-white">
//         {data}
//       </div>
//     </div>
//   );
// };
const Progress = ({ fontSize="20px" , top="32px" , size="160" ,percentage = 50, data = "50%" }) => {
  return (
    <div style={{ position: "relative", width: `${size}px`, height: `${size/2}px`, overflow: "hidden" }}>
      {/* Background Circle */}
      <div
        style={{
          position: "absolute",
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: "50%",
          border: "10px solid #374151", // gray-600
          top: "0",
          left: "0",
        }}
      ></div>

      {/* Progress Semi-Circle */}
      <div
        style={{
          position: "absolute",
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: "50%",
          border: "10px solid transparent",
          borderTopColor: "#22d3ee", // cyan-400
          borderLeftColor: "#22d3ee", // cyan-400
          top: "0",
          left: "0",
          transform: `rotate(${(180 * (percentage - 75)) / 100}deg)`,
          transition: "transform 0.3s ease",
        }}
      ></div>

      {/* Center Text */}
      <div className={` items-center flex-col  text-center font-semibold ${
                        data == "Uninsurable"
                          ? "text-xs"
                          : "text-3xl "
                      } `}
        style={{
          position: "absolute",
          width: "100%",
          textAlign: "center",
          zIndex:999,
          overflow:"visible",
          top: top,
          fontSize:fontSize ,
          fontWeight: "700",
          color: "#ffffff",
        }}
      >
        {data}
      </div>
    </div>
  );
};


export default Progress