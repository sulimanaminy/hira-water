'use client';

import { useForm } from 'react-hook-form';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

type FormData = {
  name: string;
  phone: string;
  message: string;
};

export default function ContactPage() {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert('Message Sent!');
    reset();
  };

  return (
    <section className="bg-[#f7fbff] py-16 px-6 md:px-16 lg:px-24">
      
      {/* 🔷 Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800">Contact Us</h1>
        <div className="w-12 h-1 bg-blue-400 mx-auto mt-2 rounded"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        
        {/* 🔷 Left Side (Contact Info) */}
        <div className="bg-white p-6 rounded-xl shadow-sm space-y-6">
          
          <div className="flex items-center gap-4">
            <EnvelopeIcon className="w-6 h-6 text-blue-500" />
            <div>
              <p className="font-semibold text-gray-700">Email</p>
              <p className="text-sm text-gray-500">hirawater@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <PhoneIcon className="w-6 h-6 text-blue-500" />
            <div>
              <p className="font-semibold text-gray-700">Phone</p>
              <p className="text-sm text-gray-500">+93 783 797 131</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPinIcon className="w-6 h-6 text-blue-500" />
            <div>
              <p className="font-semibold text-gray-700">Address</p>
              <p className="text-sm text-gray-500">Nangarhar, Afghanistan</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <PhoneIcon className="w-6 h-6 text-green-500" />
            <div>
              <p className="font-semibold text-gray-700">WhatsApp</p>
              <p className="text-sm text-gray-500">+93 783 797 131</p>
            </div>
          </div>

        </div>

        {/* 🔷 Right Side (Form) */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-6 rounded-xl shadow-sm space-y-4"
        >
          <h3 className="font-semibold text-gray-800">Send us a Message</h3>

          <input
            {...register('name', { required: true })}
            placeholder="Your Name"
            className="w-full border rounded-md px-3 py-2 text-gray-600 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            {...register('phone', { required: true })}
            placeholder="Phone Number"
            className="w-full border rounded-md px-3 py-2 text-gray-600 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            {...register('message', { required: true })}
            placeholder="Your Message"
            rows={4}
            className="w-full border rounded-md text-gray-600 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md text-sm shadow"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}