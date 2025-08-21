import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      <button onClick={prevImage} className="absolute left-0 top-1/2">&lt;</button>
      <img src={images[currentIndex]} alt="Carousel item" className="w-full" />
      <button onClick={nextImage} className="absolute right-0 top-1/2">&gt;</button>
    </div>
  );
};

export default Carousel;