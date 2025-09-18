// components/SearchPopUp.js
import { useState } from 'react';
import Image from 'next/image';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

const recommendations = [
    {
        id: 1,
        image: '/assets/p1.jpg',
        price: '₹799.00',
        name: 'Face Cleanser',
        rating: 4,
    },
    {
        id: 2,
        image: '/assets/p1.jpg',
        price: '₹799.00',
        name: 'Face Cleanser',
        rating: 3,
    },
    {
        id: 3,
        image: '/assets/p1.jpg',
        price: '₹799.00',
        name: 'Face Cleanser',
        rating: 4,
    },
];

export default function SearchPopUp({ onClose }) {
    const [query, setQuery] = useState('');

    return (
        <div className="fixed inset-0 z-40 flex items-start justify-center bg-black/50 p-4 pt-16 transition-opacity duration-300">
            <div className="relative w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 mb-6 right-4 text-black hover:text-gray-700"
                    aria-label="Close search"
                >
                    <XMarkIcon className="h-6 w-6" />
                </button>

               
                <div className="relative mt-2">
                    <MagnifyingGlassIcon className="absolute top-1/2 left-3 h-5 w-3 -translate-y-1/2 text-black" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name or ingredient"
                        className="w-[90%] rounded-lg border border-gray-300 py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 placeholder:text-gray-600"
                    />
                </div>

                {/* Recommendations */}
                <div className="text-black"> 
                    <h3 className="mb-4 text-xl font-semibold">Recommendations</h3>
                    <ul className="space-y-4">
                        {recommendations.map((product) => (
                            <li key={product.id} className="flex items-center space-x-4">
                                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={64}
                                        height={64}
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-900 line-through">{product.price}</p>
                                    <p className="text-lg font-medium">{product.name}</p>
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className={`h-4 w-4 ${i < product.rating ? 'fill-current text-black' : 'text-gray-400'}`}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 7.41l6.565-.955L10 1l2.946 5.455 6.565.955-4.756 4.135 1.123 6.545z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}