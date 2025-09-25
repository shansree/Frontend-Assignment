import React, { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='fixed top-0 left-0 w-full z-30 bg-white shadow-md font-sans mt-4'>
      <div className='flex items-center justify-between px-6 py-4'>
        {/* Desktop Nav */}
        <nav className='hidden md:flex gap-6 text-sm font-normal text-gray-800'>
          <a href='#' className='hover:text-gray-600'>
            About
          </a>
          <a href='#' className='hover:text-gray-600'>
            News
          </a>
          <a href='#' className='hover:text-gray-600'>
            Services
          </a>
          <a href='#' className='hover:text-gray-600'>
            Our Team
          </a>
          <a href='#' className='hover:text-gray-600'>
            Make Enquiry
          </a>
        </nav>

        {/* Desktop Contact Button */}
        <button className='hidden md:block border cursor-pointer border-gray-800 px-4 py-2 text-base hover:bg-gray-800 hover:text-white transition'>
          Contact us →
        </button>

        {/* Mobile Right Section (Hamburger + Contact button) */}
        <div className='flex items-center  md:hidden justify-between w-100 '>
          {/* Contact Button (always visible on mobile) */}
          <div>
            <button className='border border-gray-800 cursor-pointer px-4 py-2 rounded-full text-sm hover:bg-gray-800 hover:text-white transition'>
              Contact us →
            </button>
          </div>
          {/* Hamburger */}
          <div className='bg-[#F9F4EE] px-3 py-2'>
            <button
              className='text-gray-800'
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <XMarkIcon className='h-8 w-8' />
              ) : (
                <Bars3Icon className='h-8 w-8' />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className='md:hidden bg-white border-t border-gray-200 shadow-sm'>
          <nav className='flex flex-col gap-4 px-6 py-4 text-gray-800 text-sm'>
            <a href='#' className='hover:text-gray-600'>
              About
            </a>
            <a href='#' className='hover:text-gray-600'>
              News
            </a>
            <a href='#' className='hover:text-gray-600'>
              Services
            </a>
            <a href='#' className='hover:text-gray-600'>
              Our Team
            </a>
            <a href='#' className='hover:text-gray-600'>
              Make Enquiry
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
