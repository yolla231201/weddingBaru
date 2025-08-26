import img5 from "../assets/our_gallery/5.jpg";
import eventData from "../../event.json";

export default function ThankYou() {
  const groom = import.meta.env.VITE_MEMPELAI_PRIA;
  const bride = import.meta.env.VITE_MEMPELAI_WANITA;

  const message = eventData.message;

  return (
    <div
      className="flex flex-col items-center justify-between min-h-screen text-center text-white relative px-3"
      style={{
        backgroundImage: `url(${img5})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay gelap tipis */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Wrapper konten + footer */}
      <div className="flex flex-col items-center justify-end w-full relative z-10 flex-1">
        {/* Kotak konten */}
        <div className="bg-black/30 backdrop-blur-md border border-white/90 rounded-xl shadow-lg p-6 w-full max-w-3xl space-y-3 mb-5">
          {/* Judul */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold font-playwrite_us_modern">
            Thank You
          </h2>

          {/* Isi pesan */}
          {message.map((msg, index) => (
              <p key={index} className="text-xs sm:text-sm md:text-base leading-snug text-center text-gray-200 font-poppins">
                {msg.Thankyou}
              </p>
          ))}
          {/* Nama mempelai */}
          <div className="font-poppins text-gray-200">
            <p className="text-xs sm:text-sm md:text-base">
              Kami yang berbahagia
            </p>

            {/* Tambah jarak lebih lega */}
            <p className="mt-5 text-2xl sm:text-3xl md:text-4xl text-pink-200 font-Finger_Paint font-normal">
              {groom} &amp; {bride}
            </p>

            <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-200">
              Beserta keluarga
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-gray-200 mb-4">
          <p className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider font-Rubik">
            YK
          </p>
          <p className="text-[10px] sm:text-xs md:text-sm">
            All Rights Reserved by Yoke Invitation
          </p>
        </div>
      </div>
    </div>
  );
}
