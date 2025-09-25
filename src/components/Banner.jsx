'use client';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Image from 'next/image';
import banner1 from '../../public/images/banner_bg.png';
import banner2 from '../../public/images/banner_bg.png';

const slides = [
  { id: 1, image: banner1.src, title: 'From Our Farms To Your Hands' },
  { id: 2, image: banner2.src, title: 'Fresh Harvest, Every Season' },
];

export default function HeaderBanner() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const slideInterval = useRef(null);
  const duration = 5000; // autoplay duration in ms

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(slideInterval.current);
  }, [current]);

  const startAutoplay = () => {
    let start = Date.now();
    clearInterval(slideInterval.current);
    slideInterval.current = setInterval(() => {
      const timePassed = Date.now() - start;
      setProgress(Math.min((timePassed / duration) * 100, 100));
      if (timePassed >= duration) {
        handleNext();
      }
    }, 50);
  };

  const handleNext = () => {
    setProgress(0);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handleSelect = (index) => {
    setProgress(0);
    setCurrent(index);
  };

  return (
    <div className='relative w-full h-screen'>
      {/* Header */}
      <Header />
      {/* Banner Slides */}
      <div className='absolute inset-0 overflow-hidden'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={slides[current].id}
            className='absolute inset-0 bg-cover bg-center'
            style={{ backgroundImage: `url(${slides[current].image})` }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
        </AnimatePresence>
      </div>

      {/* Text Overlay */}
      <div className='relative z-10 flex items-center h-full px-12'>
        <motion.h1
          key={slides[current].title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 1 }}
          className='text-white text-[46px] md:text-[64px] font-normal max-w-xl'
        >
          <span className='text-[16px] mb-4 font-normal'>
            {' '}
            Welcome To TenTwenty Farms
          </span>
          <br />
          {slides[current].title}
        </motion.h1>
      </div>

      {/* Thumbnail + Progress Border */}
      <div className='absolute bottom-10 left-12 z-20 flex gap-4'>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => handleSelect(index)}
            className={`relative w-16 h-16 cursor-pointer overflow-hidden rounded-md ${
              current === index ? 'ring-2 ring-white' : ''
            }`}
          >
            <Image
              src={slide.image}
              alt='image'
              className='w-full h-full object-cover'
              width={100}
              height={100}
            />

            {current === index && (
              <div
                className='absolute inset-0 border-2 border-white rounded-md'
                style={{
                  maskImage:
                    'conic-gradient(white ' +
                    progress +
                    '%, transparent ' +
                    progress +
                    '%)',
                  WebkitMaskImage:
                    'conic-gradient(white ' +
                    progress +
                    '%, transparent ' +
                    progress +
                    '%)',
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
