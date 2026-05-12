// export default function QuickOrder() {
//   return (
//     <div className="bg-white p-4 rounded-xl shadow-md w-[280px]">
//       <h3 className="font-semibold mb-2">Quick Order</h3>

//       <input
//         type="text"
//         placeholder="Enter your phone number"
//         className="w-full border p-2 rounded mb-3"
//       />

//       <button className="w-full bg-blue-600 text-white py-2 rounded">
//         Order on WhatsApp
//       </button>
//     </div>
//   );
// }

'use client';

import { useState } from 'react';

export default function QuickOrder() {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleWhatsAppOrder = () => {
    if (phoneNumber) {
      const message = encodeURIComponent('Hello, I want to order water from Hira Water.');
      window.open(`https://wa.me/93782797131?text=${message}`, '_blank');
    } else {
      alert('Please enter your phone number');
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 w-90 border border-gray-100 ">
      {/* سرلیک د آیکون سره */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">⚡</span>
        <h2 className="text-lg font-bold text-gray-800">Quick Order</h2>
      </div>
      
      {/* انپوټ او بټن په یو قطار کې - دواړه برابر سایز */}
      <div className="flex flex-row gap-2">
        <input
          type="tel"
          placeholder="Enter your phone number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="flex-1 text-gray-500 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F80ED] bg-white"
        />
        <button
          onClick={handleWhatsAppOrder}
          className="bg-[#2F80ED] text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-[#1C4E80] transition flex items-center justify-center gap-1 whitespace-nowrap"
        >
          <span>💬</span>
          <span>Whatsapp</span>
        </button>
      </div>
    </div>
  );
}