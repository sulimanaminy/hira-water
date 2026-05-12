'use client';

import Image from 'next/image';

export default function AboutPage() {
  return (
    <section className="bg-[#f7fbff] py-16 px-6 md:px-16 lg:px-24">
      
      {/* 🔷 Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800">
          About Hira Water
        </h1>
        <div className="w-12 h-1 bg-blue-400 mx-auto mt-2 rounded"></div>
      </div>

      {/* 🔷 Top Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
        
        {/* Text */}
        <div>
          <p className="text-gray-600 leading-relaxed">
            Hira Water is committed to providing clean, safe and healthy
            drinking water to every home. Our advanced filtration and
            packaging process ensures the highest quality.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <Image
            src="/images/factory.png"
            alt="Factory"
            width={400}
            height={250}
            className="rounded-xl shadow-md object-cover"
            //  style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>

      {/* 🔷 Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">Our Mission</h3>
          <p className="text-sm text-gray-600">
            To provide pure and safe drinking water and promote a healthy lifestyle.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">Our Vision</h3>
          <p className="text-sm text-gray-600">
            To be the most trusted water brand and serve the community with excellence.
          </p>
        </div>

      </div>

      {/* 🔷 Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        
        <div className="bg-white p-6 rounded-xl text-center shadow-sm">
          <h2 className="text-xl font-bold text-[#2F80ED]">100%</h2>
          <p className="text-sm text-gray-600 mt-1">Pure Water</p>
        </div>

        <div className="bg-white p-6 rounded-xl text-center shadow-sm">
          <h2 className="text-xl font-bold text-[#2F80ED]">500+</h2>
          <p className="text-sm text-gray-600 mt-1">Distributors</p>
        </div>

        <div className="bg-white p-6 rounded-xl text-center shadow-sm">
          <h2 className="text-xl font-bold text-[#2F80ED]">50K+</h2>
          <p className="text-sm text-gray-600 mt-1">Happy Customers</p>
        </div>

        <div className="bg-white p-6 rounded-xl text-center shadow-sm">
          <h2 className="text-xl font-bold text-[#2F80ED]">24/7</h2>
          <p className="text-sm text-gray-600 mt-1">Service</p>
        </div>

      </div>

    </section>
  );
}