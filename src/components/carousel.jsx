'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import {
  EffectCoverflow,
  Autoplay,
  Pagination,
  Keyboard,
  Mousewheel,
} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import product1 from '../../public/images/product2.png';
import product2 from '../../public/images/product1.png';
import product3 from '../../public/images/product3.png';

export default function Slider() {
  const slides = [
    {
      id: 1,
      image: product1.src,
      name: 'Client 1',
      location: 'Dubai, United Arab Emirates',
    },
    {
      id: 2,
      image: product2.src,
      name: 'Client 2',
      location: 'New York, USA',
    },
    {
      id: 3,
      image: product3.src,
      name: 'Client 3',
      location: 'London, UK',
    },
  ];

  return (
    <>
      <div className='text-center mt-[100px]'>
        <h3 className=' text-[30px] md:text-[54px] font-normal pb-4'>
          Quality Products
        </h3>
        <p className=' text-[16px] md:text-2xl text-gray-500 text-center font-normal px-4 px-lg-[200px]'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </div>

      <div className='w-full py-6'>
        <Swiper
          modules={[
            EffectCoverflow,
            Autoplay,
            Pagination,
            Keyboard,
            Mousewheel,
          ]}
          effect='coverflow'
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          slidesPerView={1}
          initialSlide={Math.floor(slides.length / 2)}
          spaceBetween={100}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 4,
            slideShadows: false,
          }}
          keyboard={{ enabled: true }}
          mousewheel={{ thresholdDelta: 10 }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 40 },
            1024: { slidesPerView: 3, spaceBetween: 60 },
          }}
          className='mySwiper'
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className='flex flex-col items-center'>
                <img
                  src={slide.image}
                  alt={slide.name}
                  className='rounded-lg shadow-md md:w-[400px] md:h-[500px] object-cover'
                />
                <h2 className='mt-8 text-4xl font-normal text-center pb-2 '>
                  {slide.name}
                </h2>
                <p className='text-2xl text-gray-500 text-center font-normal'>
                  {slide.location}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
