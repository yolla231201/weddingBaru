import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import gambar
import Landscape from "../assets/our_gallery/video.jpg";
import Portrait1 from "../assets/our_gallery/1.jpg";
import Portrait2 from "../assets/our_gallery/2.jpg";
import Portrait3 from "../assets/our_gallery/3.jpg";
import Portrait4 from "../assets/our_gallery/4.jpg";

export default function OurGallery() {
  const sliderSettings = {
    dots: false,             // hilangkan indikator slide
    infinite: true,
    speed: 1000,
    slidesToShow: 1,         // satu gambar per slide
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false            // bisa juga hilangkan panah navigasi
  };

  const portraitImages = [Portrait1, Portrait2, Portrait3, Portrait4];

  return (
    <div className="bg-black text-white py-10 px-6 flex flex-col items-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 font-playwrite_us_modern">Our Gallery</h2>

      {/* Landscape utama */}
      <div className="w-full max-w-6xl mb-4 overflow-hidden rounded-xl shadow-lg">
        <img
          src={Landscape}
          alt="Landscape"
          className="w-full h-64 md:h-80 object-cover rounded-xl"
        />
      </div>

      {/* Slider portrait */}
      <div className="w-full max-w-3xl">
        <Slider {...sliderSettings}>
          {portraitImages.map((img, idx) => (
            <div key={idx} className="px-2">
              <img
                src={img}
                alt={`Portrait ${idx + 1}`}
                className="w-full h-80 md:h-[550px] object-cover rounded-xl shadow-lg mx-auto"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
