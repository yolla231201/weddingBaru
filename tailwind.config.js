export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        greatVibes: ['"Great Vibes"', "cursive"],
        roboto: ["Roboto", "sans-serif"],
        playfair: ['"Playfair Display"', "serif"],
        poppins: ["Poppins", "sans-serif"],
        playwrite_es: ['"Playwrite España"', 'cursive'],
        marck: ['"Marck Script"', 'cursive'],
        shadows: ['"Shadows Into Light"', 'cursive'],
        Finger_Paint: ["Finger Paint", 'sans-serif'],
        Mozila : ['"Mozilla Headline", sans-serif;'],
        playwrite_us_modern : ["Playwrite US Modern", 'cursive'],
        Rubik : ["Rubik Vinyl", 'system-ui']
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".scrollbar-none": {
          "scrollbar-width": "none" /* Firefox */,
          "-ms-overflow-style": "none" /* IE 10+ */,
        },
        ".scrollbar-none::-webkit-scrollbar": {
          display: "none" /* Chrome, Safari, Opera */,
        },
      });
    },
  ],
};
