import mempelaiPria from "../assets/mempelai_pria.jpg";
import mempelaiWanita from "../assets/mempelai_wanita.jpg";
import ScrollReveal from "../components/Animasi/ScrollReveal";

export default function CoupleInfo() {

  const groom = import.meta.env.VITE_MEMPELAI_PRIA
  const bride = import.meta.env.VITE_MEMPELAI_WANITA


  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-6 text-center text-white">
      
      {/* Judul dengan animasi */}
      <ScrollReveal enableBlur={true} baseOpacity={0} baseRotation={5} blurStrength={10}>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-playwrite_us_modern mb-10">
          Save The Date
        </h2>
      </ScrollReveal>

      {/* Mempelai Pria */}
      <ScrollReveal enableBlur={true} baseOpacity={0} baseRotation={5} blurStrength={10}>
        <div className="flex flex-col items-center mb-12">
          <img
            src={mempelaiPria}
            alt="Mempelai Pria"
            className="w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 object-cover rounded-xl shadow-lg mb-6"
          />
          <h3 className="text-xl sm:text-2xl font-semibold mb-2">{groom}</h3>
          <p className="text-sm sm:text-base text-gray-200">
            Putra pertama dari Bapak <b>Nama Ayah Pria</b> <br />
            dan Ibu <b>Nama Ibu Pria</b>
          </p>
        </div>
      </ScrollReveal>

      {/* Simbol & */}
      <ScrollReveal enableBlur={true} baseOpacity={0} baseRotation={5} blurStrength={10}>
        <div className="text-6xl font-greatVibes mb-12 text-white z-10">
          &amp;
        </div>
      </ScrollReveal>

      {/* Mempelai Wanita */}
      <ScrollReveal enableBlur={true} baseOpacity={0} baseRotation={5} blurStrength={10}>
        <div className="flex flex-col items-center">
          <img
            src={mempelaiWanita}
            alt="Mempelai Wanita"
            className="w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 object-cover rounded-xl shadow-lg mb-6"
          />
          <h3 className="text-xl sm:text-2xl font-semibold mb-2">{bride}</h3>
          <p className="text-sm sm:text-base text-gray-200">
            Putri pertama dari Bapak <b>Nama Ayah Wanita</b> <br />
            dan Ibu <b>Nama Ibu Wanita</b>
          </p>
        </div>
      </ScrollReveal>

    </div>
  );
}
