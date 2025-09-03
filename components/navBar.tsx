"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { name: "Products", hasSubmenu: true },
    { name: "Solutions", hasSubmenu: true },
    { name: "Developers", hasSubmenu: true },
    { name: "Resources", hasSubmenu: true },
    { name: "Startups", hasSubmenu: false },
    { name: "Enterprise", hasSubmenu: false },
  ];

  const bottomItems = [
    { name: "Contact sales", hasSubmenu: false },
    { name: "Pricing", hasSubmenu: false },
  ];

  return (
    <>
      <div className="sm:px-6 md:px-12 lg:px-20 py-4 bg-transparent relative">
        <div className="flex items-center justify-between animate-in fade-in duration-1000">
         <Link href="/" className="flex items-center gap-2">
          <Image  
            src="/logo.svg"
            alt="Logo"
            width={50}
            height={40}
            className="object-contain"
            priority
          />
          <span className="text-2xl font-bold text-white">Sque</span>
          </Link>

          <div className="hidden sm:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className="text-white text-sm font-medium hover:text-gray-300 transition-colors duration-200"
              >
                {item.name}
              </button>
            ))}
            {bottomItems.map((item, index) => (
              <button
                key={index}
                className="text-white text-sm font-medium hover:text-gray-300 transition-colors duration-200"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden">
            <button onClick={toggleMenu} className="p-2">
              {isMenuOpen ? (
                <span className="#fff size-4" >
                  X 
                </span>
              ) : (
                <span className="#fff size-4" >
                ## 
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 sm:hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={120}
              height={40}
              className="object-contain"
              priority
            />
            {/* <button onClick={toggleMenu} className="p-2">
              <RiCloseLine size={24} color="#000" />
            </button> */}
          </div>

          {/* Mobile Menu Content */}
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto">
              <nav className="py-2">
                {menuItems.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-100 last:border-b-0"
                  >
                    <button className="w-full flex items-center justify-between p-4 text-left text-gray-700 hover:bg-gray-50 transition-colors duration-150">
                      <span className="text-base font-medium">{item.name}</span>
                      {item.hasSubmenu && (
                        // <RiArrowRightSLine size={20} color="#666" />
                        <span className="#666 size-4" >
                        7
                        </span>
                      )}
                    </button>
                  </div>
                ))}
              </nav>
              <div className="h-4 bg-gray-50"></div>
              <nav className="py-2">
                {bottomItems.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-100 last:border-b-0"
                  >
                    <button className="w-full flex items-center justify-between p-4 text-left text-gray-700 hover:bg-gray-50 transition-colors duration-150">
                      <span className="text-base font-medium">{item.name}</span>
                    </button>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;
