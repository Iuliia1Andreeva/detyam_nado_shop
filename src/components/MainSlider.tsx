'use client'

import React, { useState, useEffect, useRef } from "react";
import slideImage from "../assets/icons/Group 284.png";
import Image, { StaticImageData } from 'next/image';
import '../styles/Main-Slider.css';

type SliderImage = {
  id: string;
  title: string;
  url: StaticImageData;
};

const slider_img: SliderImage[] = [
  { id: "11", title: "Летние новинки настольных игр 2025", url: slideImage },
  { id: "12", title: "Летние новинки настольных игр 2025", url: slideImage },
  { id: "13", title: "Летние новинки настольных игр 2025", url: slideImage },
  { id: "14", title: "Летние новинки настольных игр 2025", url: slideImage },
];

const MainSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const delay = 3000;

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slider_img.length - 1 ? 0 : prevIndex + 1
      );
    }, delay);

    return () => {
      resetTimeout();
    };
  }, [currentIndex]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slider_img.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slider_img.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="main-slider" style={{ position: "relative", margin: "auto" }}>
      <div className="slider">
        {slider_img.map((slide, index) => (
          <div
            key={slide.id}
            className="slide"
            style={{
              display: index === currentIndex ? "block" : "none",
            }}
          >
            <div className="slide-img">
              <Image src={slide.url} alt={slide.title} style={{ width: "100%" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Кнопки с иконками */}
      <button
        className="left"
        onClick={prevSlide}
        aria-label="Previous Slide"
      />
      <button
        className="right"
        onClick={nextSlide}
        aria-label="Next Slide"
      />
    </div>
  );
};

export default MainSlider;
