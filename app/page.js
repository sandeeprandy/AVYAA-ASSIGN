"use client";
import Image from 'next/image';
import { useEffect, useState } from 'react';

const carouselImages = [
  '/assets/banner2.webp',
  '/assets/dermat-banner.webp',
  '/assets/banner2.webp',
  '/assets/banner1.webp',
];
const singleImage = '/assets/hairconcern2.png';
const features = [
  { icon: '/assets/why-1.png', text: 'SLS FREE' },
  { icon: '/assets/why-1.png', text: 'PARABEN FREE' },
  { icon: '/assets/why-1.png', text: 'CRUELTY FREE' },
  { icon: '/assets/why-1.png', text: 'NO NASTIES' },

];
const categories = [
  { id: 1, name: 'SHOP BY SCENT', image: '/assets/face-cat.jpg' },
  { id: 2, name: 'SHOP BY SCENT', image: '/assets/body-cat.jpg' },
  { id: 3, name: 'SHOP BY HAIR', image: '/assets/scent-cat.jpg' },
  { id: 4, name: 'SHOP BY FACE', image: '/assets/hair-cat.jpg' },
  { id: 5, name: 'SHOP BY BODY', image: '/assets/aroma-cat.jpg' },
];

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll carousel every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" bg-white ">
   <div className="relative w-[95%] sm:w-[90%] md:w-[95%] lg:w-full mx-auto h-[50vh] sm:h-[65vh] md:h-[75vh] lg:h-[85vh] overflow-hidden rounded-lg">
  {carouselImages.map((image, index) => (
    <img
      key={index}
      src={image}
      alt={`Slide ${index + 1}`}
      className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
        index === currentIndex ? "opacity-100" : "opacity-0"
      }`}
    />
  ))}

  {/* Carousel dots */}
  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
    {carouselImages.map((_, index) => (
      <span
        key={index}
        className={`w-3 h-3 rounded-full ${
          index === currentIndex ? "bg-black" : "bg-gray-400"
        }`}
      />
    ))}
  </div>
</div>


      {/* Shop by Category Section */}
      <div className="p-8">
        <h1 className="text-2xl font-semibold text-center mb-8 font-belleza text-[#242424]">Shop by Category</h1>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-10">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center">
              <div className="w-full aspect-square overflow-hidden rounded-xl shadow-md">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="mt-4 px-4 py-2 border border-[#242424] rounded-md text-sm hover:bg-gray-100 transition text-[#242424]">
                {cat.name}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center w-screen h-screen">
        <div className="relative w-[100%] h-[90%]">
          <Image
            src={singleImage}
            alt="Full Screen Image"
            fill
            className="object-contain" // Changed from object-cover to object-contain
          />
        </div>
      </div>

      <div className="flex flex-col items-center   bg-white">
        {/* WHY AVYYA? Heading */}
        <h2 className="text-4xl font-belleza text-[#242424] mb-12 uppercase tracking-wide">
          WHY AVYYA?
        </h2>

        {/* Vertical Stack of Icons and Text */}
        <div className="flex flex-col items-center space-y-6 mb-16"> {/* mb-16 for space before the large image */}
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center">
              <Image
                src={feature.icon}
                alt={feature.text}
                width={80}
                height={80}
                className="mb-2"
              />
              <span className="text-sm text-[#242424] font-medium uppercase">
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        <div className="relative w-full max-w-4xl h-auto overflow-hidden">
          <Image
            src="/assets/why-avyya.webp"
            alt="Why Avyya bottom banner"
            width={1000}
            height={500}
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
