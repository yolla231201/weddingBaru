import { FiMapPin } from "react-icons/fi";
import { useState, useEffect } from "react";

import eventData from '../../event.json';

export default function EventTime() {
  const LocationMap = eventData.locationMap;
  const message = eventData.message;
  const agenda = eventData.agenda;
  const targetDate = new Date(eventData.targetDate);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-16">
      <div className="bg-black/20 border border-white rounded-2xl py-8 px-4 max-w-2xl text-center text-white space-y-8 shadow-lg backdrop-blur">
        {/* Countdown Timer Vertikal */}
        <div className="flex justify-center gap-6 mb-4">
          {[
            { label: "Hari", value: timeLeft.days },
            { label: "Jam", value: timeLeft.hours },
            { label: "Menit", value: timeLeft.minutes },
            { label: "Detik", value: timeLeft.seconds },
          ].map((unit, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-xs sm:text-xm md:text-xl font-bold font-playwrite_us_modern text-pink-200">
                {unit.value}
              </span>
              <span className="text-xs sm:text-sm md:text-base font-poppins">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Judul */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-playwrite_us_modern">
          Save The Date
        </h2>

        {/* Kata-kata ajakan */}
        {message.map((msg, index) => (
          <div key={index} className="space-y-2">
              <p className="text-xs sm:text-sm md:text-base font-poppins">
              {msg.eventTime}
            </p> 
          </ div>
        ))}

        {agenda.map((agendas, index) => (
          <div key={index} className="space-y-2">
            <h3 className="text-sm sm:text-base md:text-lg font-semibold font-playwrite_us_modern">
              {agendas.title}
            </h3>
            <p className="text-xs sm:text-sm md:text-base font-poppins">
              {agendas.date}
            </p>
            <p className="text-xs sm:text-sm md:text-base font-poppins">
              {agendas.time}
            </p>
            <p className="text-xs sm:text-sm md:text-base font-poppins">
              {agendas.location}
            </p>
            {index !== agendas.length - 1 && (
              <div className="border-t border-gray-400 my-4"></div>
            )}
          </div>
        ))}

        {/* Preview Google Maps */}
        <div className="w-full h-48 rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps?q=Hotel+Aston+Kupang&output=embed"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Tombol Lihat Lokasi */}
        <div className="flex justify-center items-center space-y-4">
          <button
            type="submit"
            className="flex items-center gap-2 bg-white text-black font-medium px-3 py-1.5 rounded-md hover:bg-gray-200 transition text-sm sm:text-sm md:text-sm"
          >
            <FiMapPin /> Lihat Lokasi
          </button>
        </div>
      </div>
    </div>
  );
}
