import { useEffect, useRef, useState } from 'react';

export default function Carousel({ images = [], intervalMs = 5000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(null);
  const timerRef = useRef(null);

  const total = images.length;

  const goTo = (index) => {
    if (total === 0) return;
    const nextIndex = (index + total) % total;
    setCurrentIndex(nextIndex);
  };

  const goNext = () => goTo(currentIndex + 1);
  const goPrev = () => goTo(currentIndex - 1);

  useEffect(() => {
    if (total === 0) return;
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [total, intervalMs]);

  const onTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartXRef.current == null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const threshold = 50;
    if (deltaX > threshold) goPrev();
    if (deltaX < -threshold) goNext();
    touchStartXRef.current = null;
  };

  if (total === 0) return null;

  return (
    <div
      className="relative  w-full h-48 sm:h-64 md:h-80 lg:h-96 xl:h-[28rem] 2xl:h-[32rem] overflow-hidden rounded-none shadow-2xl"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="region"
      aria-label="Product highlights"
    >
     
      {/* Header Text Overlay on Carousel */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center px-2 sm:px-4 w-full pointer-events-none">
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 sm:mb-4 bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400 bg-clip-text text-transparent drop-shadow-sm">
            {images[currentIndex].message}
          </h1>
        </div>


      {/* Enhanced Gradient Overlay for Better Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/60 z-5"></div>
      {images.map((img, idx) => (
        <div
          key={img.src || idx}
          className={`absolute inset-0 transition-opacity duration-700 ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={idx !== currentIndex}>
          <img
            src={img.src}
            alt={img.alt || ''}
            className="w-full h-full object-cover"
            draggable={false}
          />
          {img.caption ? (
            <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 bg-gradient-to-r from-blue-600/90 to-purple-600/90 backdrop-blur-sm text-white text-xs sm:text-sm md:text-base lg:text-lg px-2 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-white/20 shadow-lg">
              <span className="font-semibold"> ✨  {img.caption}</span>
            </div>
          ) : null}
        </div>
      ))}

      {/* Navigation Buttons - Responsive sizing for mobile */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={goPrev}
        className="absolute left-2 sm:left-4 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white p-1.5 sm:p-2 md:p-3 lg:p-4 hover:from-purple-700 hover:to-blue-700 hover:scale-110 transition-all duration-200 z-20 shadow-lg"
      >
        <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={goNext}
        className="absolute right-2 sm:right-4 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-1.5 sm:p-2 md:p-3 lg:p-4 hover:from-blue-700 hover:to-purple-700 hover:scale-110 transition-all duration-200 z-20 shadow-lg"
      >
        <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Navigation - Responsive positioning for mobile */}
      <div className="absolute bottom-2 sm:bottom-4 md:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 md:gap-3 z-20">
        {images.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => goTo(idx)}
            className={`h-1.5 w-1.5 sm:h-2 sm:w-2 md:h-3 md:w-3 lg:h-4 lg:w-4 rounded-full transition-all duration-200 hover:scale-125 ${
              currentIndex === idx 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg' 
                : 'bg-white/70 hover:bg-white/90'
            }`}
          />
        ))}
      </div>
    </div>
  );
}


