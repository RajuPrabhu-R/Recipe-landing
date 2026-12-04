import { useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import Sections from './Sections';

export default function HeroVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Explicitly set muted on the DOM element so browsers allow autoplay
      video.defaultMuted = true;
      video.muted = true;
      video.play().catch((error) => {
        console.warn('Autoplay was prevented by the browser:', error);
      });
    }
  }, []);

  return (
    <div className="relative h-screen w-full top-0 bg-fixed overflow-hidden">
      {/* <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster="/bg.jpg"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video> */}

      {/* Optional Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/50" />

      {/* Foreground Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-white">

        {/* <div className='flex flex-col justify-center items-center'>
            <h2 className='text-5xl m-8 font-semibold italic md:text-7xl tracking-tighter text-amber-500 shadow-xl'>Best Food</h2>
            <img src="/image.png" alt="" className='mb-10' />
            <div className='flex justify-center items-center px-8'>

            <input type="Search" name="Search" id="" placeholder='pizza'
            className='text-black bg-white w-90 md:w-200 h-15 px-10 rounded-full placeholder:text-center placeholder:text-xl border-none
             outline-none
            '/>
            <span className='p-3 mx-1 bg-white text-black rounded-full cursor-pointer'>
              <Search />
            </span>
            </div>
        </div> */}
        <div className='z-50'>
          {/* <Sections /> */}
        </div>
      </div>
    </div>
  );
}