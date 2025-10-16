const page = () => {
  return (
    <div>
      <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <div className="relative size-20 transform-3d perspective-normal animate-spin-slow">
          {/* <!-- Front --> */}
          <div className="absolute inset-0 translate-z-12 rotate-x-0 bg-sky-300/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
            1
          </div>

          {/* <!-- Back --> */}
          <div className="absolute inset-0 -translate-z-12 rotate-y-180 bg-sky-300/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
            2
          </div>

          {/* <!-- Right --> */}
          <div className="absolute inset-0 translate-x-12 rotate-y-90 bg-sky-300/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
            3
          </div>

          {/* <!-- Left --> */}
          <div className="absolute inset-0 -translate-x-12 -rotate-y-90 bg-sky-300/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
            4
          </div>

          {/* <!-- Top --> */}
          <div className="absolute inset-0 -translate-y-12 rotate-x-90 bg-sky-300/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
            5
          </div>

          {/* <!-- Bottom --> */}
          <div className="absolute inset-0 translate-y-12 -rotate-x-90 bg-sky-300/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
            6
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;



// "use client";

// import { useState } from "react";

// const Page = () => {
//   const [isPaused, setIsPaused] = useState(false);

//   return (
//     <div className="flex flex-col min-h-screen items-center justify-center bg-slate-900 gap-6">
//       {/* 3D Cube */}
//       <div
//         className={`relative size-20 transform-3d perspective-normal animate-spin-slow ${
//           isPaused ? "animate-paused" : ""
//         }`}
//       >
//         {/* Front */}
//         <div className="absolute inset-0 translate-z-12 rotate-x-0 bg-sky-400/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
//           1
//         </div>

//         {/* Back */}
//         <div className="absolute inset-0 -translate-z-12 rotate-y-180 bg-sky-400/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
//           2
//         </div>

//         {/* Right */}
//         <div className="absolute inset-0 translate-x-12 rotate-y-90 bg-sky-400/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
//           3
//         </div>

//         {/* Left */}
//         <div className="absolute inset-0 -translate-x-12 -rotate-y-90 bg-sky-400/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
//           4
//         </div>

//         {/* Top */}
//         <div className="absolute inset-0 -translate-y-12 rotate-x-90 bg-sky-400/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
//           5
//         </div>

//         {/* Bottom */}
//         <div className="absolute inset-0 translate-y-12 -rotate-x-90 bg-sky-400/75 backface-visible flex items-center justify-center text-white font-bold text-xl">
//           6
//         </div>
//       </div>

//       {/* Toggle Button */}
//       <button
//         onClick={() => setIsPaused(!isPaused)}
//         className="px-5 py-2 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600 transition"
//       >
//         {isPaused ? "Resume Rotation" : "Pause Rotation"}
//       </button>
//     </div>
//   );
// };

// export default Page;
