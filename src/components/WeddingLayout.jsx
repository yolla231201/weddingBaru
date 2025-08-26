import { useState, useEffect, useRef } from "react";
import Snowfall from "react-snowfall";
import LockScreen from "./LockScreen";
import HomePage from "../pages/HomePage";
import CoupleInfo from "../pages/CoupleInfo";
import EventTime from "../pages/EventTime";
import LoveStory from "../pages/LoveStory";
import AttendanceAndWishes from "../pages/AttendanceAndWishes";
import Gallery from "../pages/Gallery";
import ThankYou from "../pages/ThankYou";
import img3 from "../assets/our_gallery/3.jpg";
import img5 from "../assets/our_gallery/5.jpg";
import bgCircle from "../assets/our_gallery/3.jpg"; // lingkaran bg
import audioFile from "../assets/music3.mp3"; // musik
import { FiPlay, FiPause } from "react-icons/fi";

export default function WeddingLayout() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  const [scale, setScale] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  let leftWidth;
  if (windowWidth > 1200) leftWidth = Math.min(350, windowWidth * 0.33);
  else if (windowWidth > 768) leftWidth = Math.max(300, windowWidth * 0.33);
  else leftWidth = windowWidth;

  // Ketika tombol buka undangan diklik
  const handleUnlock = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsUnlocked(true);
      if (audioRef.current) {
        audioRef.current.play().catch((e) => console.log(e));
        setIsPlaying(true);
      }
    }, 500);
  };

  // Toggle play/pause musik
  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((e) => console.log(e));
      setIsPlaying(true);
    }
  };

  return (
    <div className="relative w-full h-screen">
      {/* Background kanan */}
      {windowWidth > 768 && (
        <div
          className="fixed right-0 top-0 h-screen -z-20"
          style={{
            width: `calc(100% - ${leftWidth}px)`,
            backgroundImage: `url(${img5})`,
            backgroundSize: "cover",
            backgroundPosition: "top center",
          }}
        />
      )}

      {/* Background kiri */}
      <div
        className="fixed left-0 top-0 h-screen -z-10"
        style={{
          width: `${leftWidth}px`,
          backgroundImage: `url(${img3})`,
          backgroundSize: windowWidth <= 768 ? "cover" : "auto 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          transition: "transform 0.3s ease",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* LockScreen */}
      {!isUnlocked ? (
        <div
          className="h-screen relative z-20 overflow-hidden transition-opacity duration-500"
          style={{
            width: `${leftWidth}px`,
            opacity: isClosing ? 0 : 1,
          }}
        >
          <LockScreen onUnlock={handleUnlock} />
        </div>
      ) : (
        <div
          className="h-screen relative z-10 overflow-y-auto"
          style={{ width: `${leftWidth}px` }}
        >
          <HomePage />
          <CoupleInfo />
          <EventTime />
          <LoveStory />
          <AttendanceAndWishes />
          <Gallery />
          <ThankYou />

          {/* Musik */}
          <audio ref={audioRef} src={audioFile} loop />

          {/* Lingkaran kontrol musik */}
          <button
            onClick={toggleAudio}
            className={`fixed right-4 bottom-4 w-16 h-16 rounded-full shadow-lg border-2 border-white flex items-center justify-center z-50 ${
              isPlaying ? "animate-spin" : ""
            }`}
            style={{
              backgroundImage: `url(${bgCircle})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              animationDuration: "8s",
            }}
          >
            <span className="text-white text-lg font-bold">
              {isPlaying ? <FiPause /> : <FiPlay />}
            </span>
          </button>

          {/* Salju muncul setelah buka undangan */}
          {isUnlocked && (
            <Snowfall
              snowflakeCount={100}
              speed={[0.3, 0.8]} // lambat
              style={{
                position: "fixed",
                width: "100%",
                height: "100%",
                zIndex: 100,
                pointerEvents: "none",
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
