'use client';

import { useState } from 'react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<any>(null);

  const handleTrack = () => {
    // 🔸 Demo Data (later connect with API)
    const fakeOrder = {
      id: '#1001',
      customer: 'Ahmad Khan',
      phone: '0700 123 456',
      date: 'May 15, 2024',
      product: 'Hira Bottle (2)',
      status: 'Out for Delivery',
    };

    setOrder(fakeOrder);
  };

  const steps = [
    'Order Received',
    'Processing',
    'Out for Delivery',
    'Delivered',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6f7ff] to-[#ffffff] py-10 px-4">
      
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-6">

        {/* 🔷 Title */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Track Your Order
        </h1>

        {/* 🔷 Input */}
        <div className="flex gap-2 mb-8">
          <input
            type="text"
            placeholder="Enter your Order ID (e.g. #1001)"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="flex-1 border text-gray-600 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={handleTrack}
            className="bg-[#2F80ED] text-white px-5 py-2 rounded-lg hover:bg-[#1C4E80] transition"
          >
            Track Order
          </button>
        </div>

        {/* 🔷 Progress Steps */}
        {order && (
          <>
            <div className="flex justify-between items-center mb-10">
              {steps.map((step, index) => {
                const currentIndex = steps.indexOf(order.status);

                return (
                  <div key={index} className="flex-1 text-center relative">
                    
                    {/* Circle */}
                    <div
                      className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-white text-sm
                        ${
                          index <= currentIndex
                            ? 'bg-green-500'
                            : 'bg-gray-300'
                        }`}
                    >
                      ✓
                    </div>

                    {/* Label */}
                    <p className="text-xs mt-2">{step}</p>

                    {/* Line */}
                    {index !== steps.length - 1 && (
                      <div className="absolute top-4 left-full w-full h-1 bg-gray-300 -z-10">
                        <div
                          className={`h-1 ${
                            index < currentIndex
                              ? 'bg-green-500'
                              : 'bg-gray-300'
                          }`}
                          style={{ width: '100%' }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 🔷 Order Details */}
            <div className="bg-gray-50 rounded-xl p-5 border">
              <h2 className="text-lg font-semibold mb-4 text-gray-700">
                Order Details
              </h2>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <p><strong>Order ID:</strong> {order.id}</p>
                <p><strong>Date:</strong> {order.date}</p>
                <p><strong>Customer:</strong> {order.customer}</p>
                <p><strong>Phone:</strong> {order.phone}</p>
                <p><strong>Product:</strong> {order.product}</p>
                <p>
                  <strong>Status:</strong>{' '}
                  <span className="text-blue-600 font-medium">
                    {order.status}
                  </span>
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}