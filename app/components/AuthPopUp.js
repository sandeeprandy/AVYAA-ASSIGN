
import { useState } from 'react';
import Image from 'next/image';
import { XMarkIcon } from '@heroicons/react/24/outline'; 

export default function AuthPopUp({ onClose }) {
  const [activeTab, setActiveTab] = useState('signIn'); 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 transition-opacity duration-300">
      <div className="relative w-full max-w-sm rounded-lg bg-white p-6 shadow-xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 mb-4 text-gray-500 hover:text-gray-700"
          aria-label="Close authentication form"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>

      
        <div className="flex w-full mb-6 rounded-lg overflow-hidden border border-gray-200">
          <button
            className={`flex-1 py-3 text-center text-sm font-semibold transition-colors duration-200 ${
              activeTab === 'signIn'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => setActiveTab('signIn')}
          >
            Sign In
          </button>
          <button
            className={`flex-1 py-3 text-center text-sm font-semibold transition-colors duration-200 ${
              activeTab === 'register'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        {activeTab === 'signIn' ? (
          <form className="space-y-4">
            <div className="flex flex-col">
              <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="password" className="text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-600">
                <input type="checkbox" className="mr-2 rounded border-gray-300 text-gray-600 focus:ring-gray-400" />
                Remember me
              </label>
              <a href="#" className="text-gray-600 hover:text-black">
                Forgot?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-black py-3 text-white font-semibold hover:bg-gray-800 transition"
            >
              Sign In
            </button>

            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-sm">or</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <button
              type="button"
              className="w-full flex items-center justify-center rounded-lg border border-gray-300 py-3 text-gray-700 font-semibold hover:bg-gray-50 transition"
            >
              <Image src="/assets/google-icon.png" alt="Google" width={20} height={20} className="mr-2" />
              Continue with Google
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Don&apos;t have an account?{' '}
              <a href="#" className="text-black font-semibold hover:underline" onClick={() => setActiveTab('register')}>
                Create one
              </a>
            </p>
          </form>
        ) : (
          <form className="space-y-4">
            <div className="flex flex-col">
              <label htmlFor="register-email" className="text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="register-email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="register-password" className="text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                id="register-password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
             <div className="flex flex-col">
              <label htmlFor="confirm-password" className="text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirm-password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-black py-3 text-white font-semibold hover:bg-gray-800 transition"
            >
              Register
            </button>
            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{' '}
              <a href="#" className="text-black font-semibold hover:underline" onClick={() => setActiveTab('signIn')}>
                Sign In
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}