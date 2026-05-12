export default function FeaturesCards() {
  return (
    <div className="flex gap-3">

      <div className="bg-white p-4 rounded-xl shadow w-40 text-center">
        <h4 className="font-semibold text-[#2F80ED]">Fast Delivery</h4>
        <p className="text-xs text-gray-500">On Time Delivery</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow w-40 text-center">
        <h4 className="font-semibold text-[#2F80ED]">Best Quality</h4>
        <p className="text-xs text-gray-500">Premium Water</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow w-40 text-center">
        <h4 className="font-semibold text-[#2F80ED]">24/7 Support</h4>
        <p className="text-xs text-gray-500">We are here</p>
      </div>

    </div>
  );
}

// 'use client';

// export default function FeaturesCards() {
//   const features = [
//     { icon: '🚚', title: 'Fast Delivery', subtitle: 'On Time Delivery' },
//     { icon: '💧', title: 'Best Quality', subtitle: 'Premium Water' },
//     { icon: '⭐', title: '24/7 Support', subtitle: 'We are here' },
//   ];

//   return (
//     <div className="flex flex-wrap justify-end gap-4">
//       {features.map((feature, index) => (
//         <div
//           key={index}
//           className="bg-[#DFF1F1] backdrop-blur-sm rounded-xl px-4 py-2 flex items-center gap-2 shadow-md"
//         >
//           <span className="text-2xl">{feature.icon}</span>
//           <div>
//             <p className="font-bold text-gray-800 text-sm">{feature.title}</p>
//             <p className="text-gray-500 text-xs">{feature.subtitle}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }