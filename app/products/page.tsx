'use client';

import Image from 'next/image';

const products = [
  {
    id: 1,
    name: '500ml Bottle',
    description: 'Perfect size for office and personal use.',
    image: '/images/bottle-small.png',
  },
  {
    id: 2,
    name: '1.5L Bottle',
    description: 'Ideal for family and daily use.',
    image: '/images/bottle-medium.jpeg',
  },
  {
    id: 3,
    name: '19L Bottle',
    description: 'Perfect for offices and large families.',
    image: '/images/bottle-large.jpeg',
  },
];

export default function ProductsSection() {
  return (
    <section className="py-16 bg-[#f7fbff]">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">Our Products</h2>
        <div className="w-12 h-1 bg-blue-400 mx-auto mt-2 rounded"></div>
      </div>

      <div className="grid gap-8 md:grid-cols-3 px-6 md:px-16 lg:px-24">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition"
          >
            <div className="flex justify-center mb-4">
              <Image
                src={product.image}
                alt={product.name}
                width={120}
                height={120}
                className="object-contain"
              />
            </div>

            <h3 className="font-semibold text-lg text-gray-800">
              {product.name}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              {product.description}
            </p>

            <p className="text-green-600 text-sm mt-3 font-medium">
              ● In Stock
            </p>

            <button className="mt-4 bg-blue-500 hover:bg-[#2F80ED] text-white text-sm px-5 py-2 rounded-full shadow">
              Order Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}