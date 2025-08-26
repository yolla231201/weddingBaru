import { useEffect, useState } from "react";
import GradientText from "../components/Animasi/GradientText";
import img3 from "../assets/our_gallery/3.jpg";
import { FiMail } from "react-icons/fi";

export default function LockScreen({ onUnlock }) {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  const groom = import.meta.env.VITE_MEMPELAI_PRIA
  const bride = import.meta.env.VITE_MEMPELAI_WANITA
  const guest = import.meta.env.VITE_GUEST

  // Load fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Caveat&family=Great+Vibes&family=Roboto&family=Playfair+Display&family=Poppins&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  // Update window width
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const backgroundStyle = {
    backgroundImage: `url(${img3})`,
    backgroundSize: "cover",
    backgroundPosition: windowWidth > 1024 ? "top center" : "center",
    backgroundRepeat: "no-repeat",
    filter: "brightness(40%)",
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between text-center px-6 py-12">
      {/* Background */}
      <div className="absolute inset-0 -z-10" style={backgroundStyle}></div>

      {/* Judul di atas */}
      <div className="relative z-10 mb-6">
        <h1 className="text-white font-extrabold text-lg sm:text-xl md:text-2xl leading-tight">
          WEDDING INVITATION
        </h1>
      </div>

      {/* Nama pasangan di atas */}
      <div className="relative z-10 mb-8">
        <GradientText
          animationSpeed={8}
          showBorder={false}
          className="mx-auto text-4xl sm:text-5xl md:text-6xl  font-playwrite_us_modern flex flex-wrap items-center justify-center gap-2"
        >
          <span>{groom}</span>
          <span>&amp;</span>
          <span>{bride}</span>
        </GradientText>
      </div>

      {/* Teks undangan + button di bawah */}
      <div className="w-full relative z-10 text-center px-4 py-4 font-poppins mt-auto">
        <h3 className="text-gray-200 text-sm sm:text-base md:text-lg leading-snug mb-2 max-w-xs sm:max-w-md mx-auto">
          Kepada Yth. Bapak/Ibu/Saudara/i,
          <br />
          <span className="text-white font-semibold font-playfair text-2xl sm:text-3xl md:text-4xl tracking-widest">
            {guest}
          </span>
        </h3>

        <p className="text-white text-[10px] sm:text-[13px] md:text-[14px] mb-6 max-w-xs sm:max-w-md mx-auto">
          Mohon maaf jika ada kesalahan penulisan nama dan gelar
        </p>

        <button
          type="button"
          onClick={onUnlock}
          className="inline-flex items-center gap-2 bg-white text-black font-medium px-3 py-2 rounded-md hover:bg-gray-200 transition text-sm sm:text-sm md:text-sm"
        >
          <FiMail /> Buka Undangan
        </button>
      </div>
    </div>
  );
}
