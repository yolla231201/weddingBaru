import { useEffect, useState } from "react";
import SplitText from "../components/Animasi/SplitText";
import GradientText from "../components/Animasi/GradientText";
import TextType from "../components/Animasi/TextType";
import img4 from "../assets/our_gallery/4.jpg";

export default function HomePage() {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  const groom = import.meta.env.VITE_MEMPELAI_PRIA
  const bride = import.meta.env.VITE_MEMPELAI_WANITA

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Caveat&family=Great+Vibes&family=Roboto&family=Playfair+Display&family=Poppins&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const backgroundStyle = {
    backgroundImage: `url(${img4})`,
    backgroundSize: "cover",
    backgroundPosition: windowWidth > 1024 ? "top center" : "center",
    backgroundRepeat: "no-repeat",
    filter: "brightness(40%)",
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between text-center pt-10">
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

      <div className="w-full relative z-10 bg-black/70 text-center px-4 py-4">
        <TextType
          as="p"
          text={[
            "Dengan penuh rasa syukur kami mengundang, Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu di hari bahagia kami",
          ]}
          typingSpeed={30}
          pauseDuration={1100}
          showCursor={false}
          className="text-white font-poppins text-xs sm:text-sm md:text-sm lg:text-base leading-relaxed max-w-3xl mx-auto"
        />
      </div>
    </div>
  );
}
