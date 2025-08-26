import LoveStoryData from '../../event.json'

export default function LoveStory() {
  const stories = LoveStoryData.Love_Story;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center text-white bg-black py-5">
      {/* Judul Section */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
        Love Story
      </h2>

      {/* Container konten hitam solid */}
      <div className="bg-black shadow-lg max-w-2xl w-full p-6">
        {stories.map((story, index) => (
          <div key={index} className="mb-6 last:mb-0">
            {/* Garis kiri-kanan + tanggal */}
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-grow border-t border-gray-500"></div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-pink-200 whitespace-nowrap font-playwrite_us_modern">
                {story.date}
              </h3>
              <div className="flex-grow border-t border-gray-500"></div>
            </div>

            {/* Isi cerita */}
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-200 text-justify font-poppins">
              {story.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
