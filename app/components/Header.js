"use client";

import {
    MagnifyingGlassIcon,
    UserIcon,
    HeartIcon,
    ShoppingBagIcon,
    Bars3Icon,
    XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import SearchPopUp from "./SearchPopup";
import AuthPopUp from "./AuthPopUp";
import { useState } from "react";

export default function Header() {
    const [showSearchPopUp, setShowSearchPopUp] = useState(false);
    const [showAuthPopUp, setShowAuthPopUp] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const scrollText = "Get 10% OFF on your first order        ";

    return (
        <header className="w-full">
            {/* Top scrolling banner */}
            <div className="scroll-wrapper h-12 p-8 shadow-md">
                <div className="scroll-text flex font-sans text-sm">
                    {Array(18)
                        .fill(scrollText)
                        .map((text, idx) => (
                            <span key={idx} className="mr-12">
                                {text}
                            </span>
                        ))}
                </div>
            </div>

            {/* Main navigation bar */}
            <div className="bg-white shadow-md">
                <div className="flex items-center justify-between p-6">
                    {/* Logo */}
                    <Link href="/">
                        <Image
                            src="/assets/ayya-logo.png"
                            alt="Ayya Logo"
                            width={140}
                            height={60}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-9 text-lg text-black font-sans">
                        <Link href="/">Home</Link>
                        <Link href="/skin-care">Skin Care</Link>
                        <Link href="/hair-care">Hair Care</Link>
                        <Link href="/bodycare">Bodycare</Link>
                        <Link href="/lifestyle">Lifestyle</Link>
                        <Link href="/combos">Combos</Link>
                        <Link href="/contact">Contact Us</Link>
                    </nav>


                    <div className="flex items-center space-x-6 text-xl text-[#242424]">
                        <button onClick={() => setShowSearchPopUp(true)} aria-label="Search">
                            <MagnifyingGlassIcon className="h-6 w-6" />
                        </button>
                        <button
                            aria-label="Account"
                            onClick={() => setShowAuthPopUp(true)}
                        >
                            <UserIcon className="h-6 w-6" />
                        </button>
                        <button aria-label="Wishlist">
                            <HeartIcon className="h-6 w-6" />
                        </button>

                        <button aria-label="Cart">
                            <ShoppingBagIcon className="h-6 w-6" />
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden"
                            onClick={() => setMobileMenuOpen(true)}
                            aria-label="Open Menu"
                        >
                            <Bars3Icon className="h-7 w-7" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar Menu */}
            <div
                className={`fixed inset-0 z-50 bg-black bg-opacity-50 transition-opacity ${mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={() => setMobileMenuOpen(false)}
            >
                <div
                    className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                    onClick={(e) => e.stopPropagation()} 
                >
                    <div className="flex items-center justify-between p-4 border-b">
                        <span className="text-lg font-bold text-black">Menu</span>
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            aria-label="Close Menu"
                            className="text-black"
                        >
                            <XMarkIcon className="h-6 w-6 text-black" />
                        </button>
                    </div>

                    <nav className="flex flex-col p-4 space-y-4 text-lg text-black">
                        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-black">
                            Home
                        </Link>
                        <Link href="/skin-care" onClick={() => setMobileMenuOpen(false)} className="text-black">
                            Skin Care
                        </Link>
                        <Link href="/hair-care" onClick={() => setMobileMenuOpen(false)} className="text-black">
                            Hair Care
                        </Link>
                        <Link href="/bodycare" onClick={() => setMobileMenuOpen(false)} className="text-black">
                            Bodycare
                        </Link>
                        <Link href="/lifestyle" onClick={() => setMobileMenuOpen(false)} className="text-black">
                            Lifestyle
                        </Link>
                        <Link href="/combos" onClick={() => setMobileMenuOpen(false)} className="text-black">
                            Combos
                        </Link>
                        <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-black">
                            Contact Us
                        </Link>
                    </nav>
                </div>
            </div>


            {/* Popups */}
            {showSearchPopUp && (
                <SearchPopUp onClose={() => setShowSearchPopUp(false)} />
            )}
            {showAuthPopUp && <AuthPopUp onClose={() => setShowAuthPopUp(false)} />}
        </header>
    );
}
