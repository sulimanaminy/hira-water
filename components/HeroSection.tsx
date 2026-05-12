export default function HeroSection() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 pt-20">

      {/* Left */}
      <div className="max-w-xl">
        <h1 className="text-5xl font-bold text-[#2F80ED] mb-4">
          HIRA
        </h1>
        <h2 className="text-xl text-gray-700 mb-4">
          PURE DRINKING WATER
        </h2>

        <p className="text-gray-600 mb-6">
          پاکی اوبه، سالم ژوند، ستاسو انتخاب
        </p>

        <div className="flex gap-4">
          <button className="bg-[#2F80ED] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1C4E80] transition shadow-md">
            Order Now
          </button>
          <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition shadow-md">
            Track Order
          </button>
        </div>
      </div>

      {/* Right Image */}
      {/* <div>
        <img src="/images/bottle.png" className="w-[400px]" />
      </div> */}

    </div>
  );
}


// 'use client';

// export default function HeroSection() {
//   return (
//     <div className="flex flex-col items-start justify-start mt-6 md:mt-12 ml-0 md:ml-8 lg:ml-50 text-center">
//       {/* HIRA په نیلي رنګ کې */}
//       <h1 className="text-6xl text-center md:text-7xl font-bold leading-tight" style={{ color: '#2F80ED' }}>
//         HIRA
//       </h1>
//       <p className="text-xl md:text-2xl font-bold text-gray-700 mt-0">PURE DRINKING WATER</p>
//       <p className="text-lg text-gray-600 mt-2 font-medium">پاکی اوبه د سالم ژوند انتخاب</p>
      
//       {/* Clean / Safe / Healthy */}
//       <div className="flex flex-wrap gap-4   mt-3">
//         <div className="flex items-center gap-2">
//           <span className="text-green-600 text-xl">✓</span>
//           <span className="text-gray-700 font-medium">Clean</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="text-green-600 text-xl">✓</span>
//           <span className="text-gray-700 font-medium">Safe</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="text-green-600 text-xl">✓</span>
//           <span className="text-gray-700 font-medium">Healthy</span>
//         </div>
//       </div>

//       {/* تڼۍ */}
//       <div className="flex flex-wrap gap-2 mt-5">
//         <button className="bg-[#2F80ED] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1C4E80] transition shadow-md">
//           Order Now
//         </button>
//         <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition shadow-md">
//           Track Order
//         </button>
//       </div>
//     </div>
//   );
// }