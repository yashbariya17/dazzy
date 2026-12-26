import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination } from "swiper/modules";

const media = [
  "/videos/D.BON POSTER.jpg.jpeg",
  "/videos/D’LOVE POSTER.jpg.jpeg",
  "/videos/D'BITES POSTER.jpg.jpeg",
  "/videos/KUNAFA POSTER.jpg.jpeg",
];

const isVideo = (src: string) => {
  return /\.(mp4|webm|ogg|mov)$/i.test(src);
};

const VideoSlider: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const [loading, setLoading] = useState(true);

  const handleSlideChange = (swiper: SwiperType) => {
    // Clear previous image timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Pause all videos
    swiper.el.querySelectorAll("video").forEach((video) => {
      video.pause();
    });

    // Get currently active slide
    const activeSlide = swiper.slides[swiper.activeIndex];
    const currentVideo = activeSlide?.querySelector("video");

    if (currentVideo) {
      // Play active video from beginning
      currentVideo.currentTime = 0;
      currentVideo.play().catch(() => {});
    } else {
      // Automatically change image after 5 seconds
      timerRef.current = setTimeout(() => {
        if (!swiper.destroyed) {
          swiper.slideNext();
        }
      }, 5000);
    }
  };

  const handleVideoEnd = () => {
    swiperRef.current?.slideNext();
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
          <img
            src="/loader.gif"
            alt="Loading..."
            className="max-h-[75vh]"
          />
        </div>
      )}

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        pagination={{ clickable: true }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          handleSlideChange(swiper);
        }}
        onSlideChange={handleSlideChange}
        className="h-full w-full"
      >
        {media.map((src, i) => (
          <SwiperSlide key={i}>
            {isVideo(src) ? (
              <video
                src={src}
                muted
                preload="auto"
                playsInline
                className="block h-auto w-full object-cover"
                onLoadedData={() => {
                  if (i === 0) setLoading(false);
                }}
                onEnded={handleVideoEnd}
                onError={() => {
                  if (i === 0) setLoading(false);
                }}
              />
            ) : (
              <img
                src={src}
                alt={`Product Banner ${i + 1}`}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="block h-auto w-full object-cover"
                onLoad={() => {
                  if (i === 0) setLoading(false);
                }}
                onError={() => {
                  if (i === 0) setLoading(false);
                }}
              />
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default VideoSlider;