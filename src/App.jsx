import { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import friendImg from "./assets/friend.jpg";
import logoImg from "./assets/logo.jpg";
import happyImg from "./assets/happy.jpg";
import sadImg from "./assets/sad.jpg";
import angryImg from "./assets/angry.jpg";
import joyImg from "./assets/joy.jpg";
import birthdayVideo from "./assets/birthdayVideo.mp4";
import birthdayMusic from "./assets/birthdaySong.mp3";

export default function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  useEffect(() => {
    const playMusic = async () => {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.log("Autoplay blocked by browser", err);
      }
    };
    playMusic();
  }, []);
  const photoRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMusic = () => {
    if (!isPlaying) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleCelebrate = () => {
    photoRef.current.scrollIntoView({ behavior: "smooth" });
    audioRef.current.play();
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-yellow-200">
      <Confetti width={windowSize.width} height={windowSize.height} />
      <div className="relative">
        {/* Background music */}
        <audio ref={audioRef} autoPlay loop src={birthdayMusic} />

        {/* Music control button */}
        <button
          onClick={toggleMusic}
          className="fixed top-4 right-4 bg-purple-500 text-white px-4 py-2 rounded-full shadow-md hover:scale-105 transition z-50"
        >
          {isPlaying ? "🔊 Pause Music" : "🎵 Please Play Music"}
        </button>

        {/* Rest of your website code goes here */}
      </div>
      {/* Birthday Card Section */}
      <div className="relative flex flex-col items-center justify-center min-h-screen px-4 sm:px-6">
        {/* Background Image */}
        <img
          src={friendImg}
          alt="Friend Background"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />

        {/* Birthday Card */}
        <div className="bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 sm:p-10 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg text-center relative z-10 animate-float transform transition hover:scale-105">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-700 mb-4 leading-snug animate-pulse">
            🎂 Happy Birthday!
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 leading-relaxed">
            Dear <span className="font-semibold text-pink-500">Teddy Bear</span>
            , wishing you an amazing day filled with love, laughter & happiness.
            I hope god give you all the beautiful things you deserve. Keep going
            and grab everything. 💖
          </p>
          <button
            onClick={handleCelebrate}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full shadow-md hover:scale-110 transition w-full sm:w-auto"
          >
            🎉 Celebrate Now 🎉
          </button>
        </div>
      </div>

      {/* Friend's Photo Section */}
      <div
        ref={photoRef}
        className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6"
      >
        <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-10 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg text-center animate-fadeInUp">
          <img
            src={logoImg}
            alt="Birthday Friend"
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-52 lg:h-52 object-cover rounded-full mx-auto mb-6 shadow-md transition-transform duration-500 hover:scale-110"
          />
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-pink-600 mb-3 leading-snug">
            Cheers to You 🥳
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
            May your dreams sparkle, your laughter never fade, and every moment
            of today be as wonderful as you are! 🌸✨ you are like a light in my
            life whenever I feel like numb I go to you scream at you because I
            know you will never let me go even I am in my bad days or good time
            you are my baddy, love, friend, happiness, sadness all of these.
          </p>
        </div>
      </div>

      {/* Memories Slider Section */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-purple-700 mb-6">
          💭 Your moods
        </h2>

        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ clickable: true }}
          navigation
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 3 },
          }}
          className="w-full max-w-6xl"
        >
          {[happyImg, sadImg, angryImg, joyImg].map((img, idx) => {
            const titles = [
              "Happy Times 😊",
              "Sad Days 😢",
              "Angry Fights 😡",
              "Joyful Moments 🎉",
            ];
            const colors = ["pink-600", "blue-600", "red-600", "green-600"];
            return (
              <SwiperSlide key={idx}>
                <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-md text-center">
                  <img
                    src={img}
                    alt={titles[idx]}
                    className="w-full sm:h-56 md:h-64 lg:h-72 object-contain rounded-lg mb-4"
                  />
                  <h3
                    className={`text-lg sm:text-xl font-semibold ${
                      colors[idx] === "pink-600"
                        ? "text-pink-600"
                        : colors[idx] === "blue-600"
                        ? "text-blue-600"
                        : colors[idx] === "red-600"
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {titles[idx]}
                  </h3>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* Video Section */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-purple-700 mb-6">
          🎬 A Special Birthday Video
        </h2>

        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 max-w-full sm:max-w-3xl w-full">
          <video
            src={birthdayVideo}
            autoPlay
            loop
            muted
            controls
            className="w-full h-auto rounded-xl shadow-md"
          />

          <p className="mt-4 text-center text-purple-700 font-semibold">
            Enjoy this little surprise we made for you! 💖✨
          </p>
        </div>
      </div>

      {/* Contact Form Section */}
      {/* <div className="flex flex-col items-center justify-center py-16 px-4 sm:px-6 bg-gradient-to-r from-pink-200 via-purple-200 to-yellow-200">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-purple-700 mb-6">
          ✉️ Send Me a Sweet Message
        </h2>

        <form
          action="mailto:poojadmyadava@gmail.com"
          method="POST"
          encType="text/plain"
          className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 max-w-full sm:max-w-md w-full flex flex-col gap-4"
        >
          <input
            type="text"
            name="Name"
            placeholder="Your Name"
            className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-300 focus:outline-none transition"
            required
          />
          <input
            type="email"
            name="Email"
            placeholder="Your Email"
            className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-300 focus:outline-none transition"
            required
          />
          <textarea
            name="Message"
            placeholder="Write something sweet..."
            className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-300 focus:outline-none transition resize-none h-32"
            required
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-md hover:scale-105 transition text-lg"
          >
            Send 💌
          </button>
        </form>
      </div> */}
    </div>
  );
}
