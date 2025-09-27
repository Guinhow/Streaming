import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import '../styles/Carousel.css';

export default function Carousel({ videos, intervalTime = 3000 }) {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const nextItem = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === videos.length - 1 ? 0 : prevIndex + 1
    );
    resetTimer();
  };

  const prevItem = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? videos.length - 1 : prevIndex - 1
    );
    resetTimer();
  };

  const goToItem = (index) => {
    setCurrentIndex(index);
    resetTimer();
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === videos.length - 1 ? 0 : prevIndex + 1
      );
    }, intervalTime);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [videos.length, intervalTime]);

  useEffect(() => {
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: itemWidth * currentIndex,
        behavior: 'smooth',
      });
    }
  }, [currentIndex]);

  return (
    <div className="carousel-wrapper">
      <button className="carousel-btn left" onClick={prevItem}>
        ◀
      </button>

      <div ref={carouselRef} className="carousel-container">
        {videos.map((video) => (
          <div
            key={video.id}
            className="carousel-item"
            onClick={() => navigate(`/player/${video.id}`)}
          >
            <img src={video.thumbnail} alt={video.title} />
            <h4>{video.title}</h4>
          </div>
        ))}
      </div>

      <button className="carousel-btn right" onClick={nextItem}>
        ▶
      </button>

      <div className="carousel-indicators">
        {videos.map((_, index) => (
          <span
            key={index}
            className={`indicator ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToItem(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}
