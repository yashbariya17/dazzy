import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

const videos = [
  "/videos/OH!WOW.mp4",
  "/videos/DLOVE SLIDER.mp4",
  "/videos/DAZZY CHOCO BON.mp4",
  "/videos/BIG STAR.mp4",
  "/videos/FRUIT JELLOS SLIDER.mp4",
  "/videos/CHOCO & MILK STIX 3.mp4",
  "/videos/DOUBLE CANDY VIDEO .mp4",
];

const VideoSlider: React.FC = () => {
  const swiperRef = useRef<any>(null);
  const videoRefs = useRef<HTMLVideoElement[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Auto-play the first video on mount & set fallback timeout so loader never blocks indefinitely
  useEffect(() => {
    const firstVideo = videoRefs.current[0];
    if (firstVideo) {
      firstVideo.play().catch(() => {});
    }
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleSlideChange = (swiper: any) => {
    const currentIdx = swiper.realIndex ?? swiper.activeIndex;
    setActiveIndex(currentIdx);

    // Pause all other videos
    videoRefs.current.forEach((video, idx) => {
      if (video && idx !== currentIdx) {
        video.pause();
      }
    });

    // Play only active one
    const currentVideo = videoRefs.current[currentIdx];
    if (currentVideo) {
      currentVideo.currentTime = 0;
      currentVideo.play().catch(() => {});
    }
  };

  const handleVideoEnd = (swiper: any) => {
    swiper.slideNext();
  };

  return (
    <>
      {loading && (
        <div className="fixed top-0 inset-0 flex flex-col items-center justify-center bg-white z-50 transition-opacity duration-300">
          <img
            src="/images/logo.webp"
            alt="Dazzy Logo"
            className="w-36 animate-pulse object-contain"
          />
          <div className="mt-4 w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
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
        }}
        onSlideChange={(swiper) => handleSlideChange(swiper)}
        className="h-full w-full"
      >
        {videos.map((src, i) => {
          const isCurrent = i === activeIndex;
          const isNext = i === (activeIndex + 1) % videos.length;
          const preloadMode = isCurrent ? "auto" : isNext ? "metadata" : "none";

          return (
            <SwiperSlide key={i}>
              <video
                ref={(el) => {
                  if (el) videoRefs.current[i] = el;
                }}
                src={src}
                muted
                autoPlay={i === 0}
                preload={preloadMode}
                className="h-auto w-full object-cover"
                playsInline
                onLoadedData={() => {
                  if (i === 0) setLoading(false);
                }}
                onEnded={() => handleVideoEnd(swiperRef.current)}
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
};

export default VideoSlider;