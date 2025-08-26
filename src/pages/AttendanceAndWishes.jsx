import { useState } from "react";
import { FiSend } from "react-icons/fi";
import img5 from "../assets/our_gallery/5.jpg";

export default function AttendanceAndWishes() {
  const [attendance, setAttendance] = useState("");
  const [attendeeName, setAttendeeName] = useState("");
  const [wishes, setWishes] = useState([]);
  const [wishName, setWishName] = useState("");
  const [wishMessage, setWishMessage] = useState("");

  const handleAttendanceSubmit = (e) => {
    e.preventDefault();
    if (!attendeeName || !attendance) return;
    alert(`Terima kasih ${attendeeName}, konfirmasi anda: ${attendance}`);
    setAttendeeName("");
    setAttendance("");
  };

  const handleWishSubmit = (e) => {
    e.preventDefault();
    if (!wishName || !wishMessage) return;

    const newWish = {
      name: wishName,
      message: wishMessage,
      time: new Date().toLocaleString("id-ID"),
    };
    setWishes([newWish, ...wishes]);
    setWishName("");
    setWishMessage("");
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen px-4 py-12 relative text-white"
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay gelap tipis untuk background */}
      <div className="absolute inset-0"></div>

      {/* Kotak utama dari atas sampai bawah */}
      <div className="relative z-10 w-full max-w-4xl p-8 bg-black/20 backdrop-blur border border-white/90 rounded-xl space-y-12">
        {/* Attendance */}
        <div>
          <h2 className="text-lg sm:text-xl md:text-xl font-bold mb-4 font-playwrite_us_modern">
            Confirm Your Attendance
          </h2>
          <form
            onSubmit={handleAttendanceSubmit}
            className="space-y-4 text-left"
          >
            <div>
              <label className="block mb-1 text-sm sm:text-base text-gray-200">
                Nama Tamu
              </label>
              <input
                type="text"
                value={attendeeName}
                onChange={(e) => setAttendeeName(e.target.value)}
                className="w-full bg-transparent text-white border-0 border-b border-white/50 focus:border-white focus:outline-none py-1 text-sm sm:text-sm md:text-base"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm sm:text-base text-gray-200">
                Konfirmasi Kehadiran
              </label>
              <select
                value={attendance}
                onChange={(e) => setAttendance(e.target.value)}
                className="w-full bg-transparent text-white border-0 border-b border-white/50 focus:border-white focus:outline-none py-1 text-sm sm:text-sm md:text-base"
              >
                <option value="" className="bg-black/50">
                  Pilih salah satu
                </option>
                <option value="Hadir" className="bg-black/50">
                  Hadir
                </option>
                <option value="Tidak Hadir" className="bg-black/50">
                  Tidak Hadir
                </option>
              </select>
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 bg-white text-black font-medium px-3 py-1.5 rounded-md hover:bg-gray-200 transition text-sm sm:text-sm md:text-sm"
            >
              <FiSend /> Konfirmasi
            </button>
          </form>
        </div>

        {/* Wishes & Gift */}
        <div>
          <h2 className="text-lg sm:text-xl md:text-xl font-bold mb-4 font-playwrite_us_modern">
            Wishes & Gift
          </h2>
          <form
            onSubmit={handleWishSubmit}
            className="space-y-4 text-left mb-6"
          >
            <div>
              <label className="block mb-1 text-sm sm:text-base text-gray-200">
                Nama Tamu
              </label>
              <input
                type="text"
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
                className="w-full bg-transparent text-white border-0 border-b border-white/50 focus:border-white focus:outline-none py-1 text-sm sm:text-sm md:text-base"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm sm:text-base text-gray-200">
                Ucapan & Doa
              </label>
              <textarea
                value={wishMessage}
                onChange={(e) => setWishMessage(e.target.value)}
                rows="2"
                className="w-full bg-transparent text-white border-0 border-b border-white/50 focus:border-white focus:outline-none py-1 resize-none text-sm sm:text-sm md:text-base"
              ></textarea>
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 bg-white text-black font-medium px-3 py-1.5 rounded-md hover:bg-gray-200 transition text-sm sm:text-sm md:text-sm"
            >
              <FiSend /> Kirim Ucapan
            </button>
          </form>

          {/* List ucapan */}
          <div className="space-y-4">
            {wishes.map((wish, index) => (
              <div
                key={index}
                className="p-3 bg-black/30 backdrop-blur-sm rounded-md text-left"
              >
                <h4 className="font-semibold text-pink-200 text-sm sm:text-sm md:text-base">
                  {wish.name}
                </h4>
                <p className="text-gray-200 text-xs sm:text-sm md:text-base">
                  {wish.message}
                </p>
                <p className="text-xs text-gray-400 mt-1">{wish.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
