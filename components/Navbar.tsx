// 'use client';

// import Link from 'next/link';

// export default function Navbar() {
//   return (
//     <div className="w-full bg-gradient-to-r from-white via-[#6DD5FA] to-[#2980B9] px-6 md:px-12 py-4 flex justify-between items-center shadow-sm">

//       {/* Logo */}
//       <div className="flex items-center gap-2">
//         <img src="/images/factory-logo.png" className="w-12 h-12" />
//         <div>
//           <h1 className="font-bold text-blue-900">HIRA</h1>
//           <p className="text-xs text-gray-500">PURE DRINKING WATER</p>
//         </div>
//       </div>

//       {/* Menu */}
//       <div className="hidden md:flex gap-6 text-sm text-gray-700">
//         <Link href="/">Home</Link>
//         <Link href="/products">Products</Link>
//         <Link href="/about">About</Link>
//         <Link href="/distributors">Distributors</Link>
//         <Link href="/track-order">Track Order</Link>
//         <Link href="/contact">Contact</Link>
//       </div>

//       {/* Button */}
//       <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
//         Admin Login
//       </button>
//     </div>
//   );
// }

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MagnifyingGlassIcon, UserIcon, Bars3Icon } from '@heroicons/react/24/outline';
import { useState, useRef, useEffect } from 'react';
import { GlobeAltIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
export default function Navbar() {

const [isLangOpen, setIsLangOpen] = useState(false);
const [selectedLang, setSelectedLang] = useState('EN');
const langRef = useRef<HTMLDivElement>(null);
const languages = [
  { code: 'EN', name: 'English' },
  { code: 'PS', name: 'پښتو' },
  { code: 'DR', name: 'دری' },
];

const handleLangSelect = (lang: string) => {
  setSelectedLang(lang);
  setIsLangOpen(false);
};

 useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    if (langRef.current && !langRef.current.contains(event.target as Node)) {
      setIsLangOpen(false);
    }
  }

  document.addEventListener('mousedown', handleClickOutside);

  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, []);
  return (
    <header className="w-full bg-gradient-to-r from-white via-[#cceeff] to-[#7ec8f5] shadow-sm">
      <div className="px-6 md:px-12 lg:px-20 py-3 flex items-center justify-between">
        
        {/* 🔷 Logo Section */}
        <Link href="/" className="flex items-center gap-3 cursor-pointer">
          <Image
            src="/images/factory-logo.png"
            alt="Hira Logo"
            width={50}
            height={50}
            className="object-contain"
          />
          <div className="leading-tight">
            <h1 className="text-xl font-bold text-[#2F80ED]">HIRA</h1>
            <p className="text-[10px] text-gray-500 font-semibold">
              PURE DRINKING WATER
            </p>
          </div>
        </Link>

        {/* 🔷 Menu Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/products" className="hover:text-blue-600">Products</Link>
          <Link href="/about" className="hover:text-blue-600">About Us</Link>
          {/* <Link href="/distributors" className="hover:text-blue-600">Distributors</Link> */}
          <Link href="/contact" className="hover:text-blue-600">
           Contact
         </Link>
          <Link href="/track-order" className="hover:text-blue-600">Track Order</Link>
        </nav>

        {/* 🔷 Right Side Icons */}
        <div className="flex items-center gap-3">
          
          {/* Admin Button */}
          <Link
            href="/admin/login"
            className="hidden md:block bg-[#2F80ED] text-white text-sm px-4 py-2 rounded-full hover:bg-[#1C4E80] transition shadow-md"
          >
            Admin Login
          </Link>

          {/* Icons */}
          <button className="p-2 rounded-md hover:bg-white/60">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 rounded-md hover:bg-white/60">
            <UserIcon className="w-5 h-5 text-gray-700" />
          </button>

          <button className="p-2 rounded-md hover:bg-white/60 md:hidden">
            <Bars3Icon className="w-6 h-6 text-gray-700" />
          </button>
         {/* 🌐 Language Switcher */}
  <div ref={langRef} className="relative">
  <button
    onClick={() => setIsLangOpen(!isLangOpen)}
    className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md border border-gray-200"
  >
    <GlobeAltIcon className="w-4 h-4 text-[#2F80ED]" />
    <span className="text-sm font-medium text-gray-700">
      {selectedLang}
    </span>
    <ChevronDownIcon className="w-3 h-3 text-gray-500" />
  </button>

  {isLangOpen && (
    <div className="absolute right-0 mt-2 w-28 bg-white rounded-lg shadow-lg border z-50">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleLangSelect(lang.code)}
          className={`block w-full text-left px-4 py-2 text-sm ${
            selectedLang === lang.code
              ? 'bg-[#2F80ED] text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {lang.name}
        </button>
      ))}
    </div>
  )}
</div>
        </div>
      </div>
    </header>
  );
}