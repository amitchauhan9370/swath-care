import { useState, useEffect, useContext } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { reviews } = useContext(AppContext);

  const totalReviews = reviews ? reviews.length : 0;
  const averageRating = totalReviews > 0 ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1) : 0;

  const slides = [
    {
      id: "hospital-1",
      content: (
        <div className="w-full flex-shrink-0 flex flex-col md:flex-row flex-warp bg-blue-50 dark:bg-gray-700 rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden relative">
          <div className="w-full flex flex-col items-start justify-center gap-4 py-6 m-auto md:py-[4vw]">
            <p className="text-2xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white font-bold leading-tight lg:leading-tight">
              Navjeevan Multispeciality Hospital
            </p>

            {/* Dynamic Overall Review Feature */}
            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 mt-2 rounded-full border border-gray-200 dark:border-gray-600 shadow-sm w-fit transition-all hover:shadow-md cursor-default">
              <span className="text-2xl text-yellow-500 mb-1">★</span>
              <p className="font-bold text-gray-800 dark:text-gray-100 text-lg">{averageRating}</p>
              <span className="text-gray-400 dark:text-gray-500 mx-1">|</span>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{totalReviews} trusted reviews</p>
            </div>

            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-lg font-medium mt-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-red-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <p>Boisar, Palghar</p>
            </div>
          </div>
        </div>
      ),
    }
  ];

  useEffect(() => {
    // Auto-slide animation disabled
    // const timer = setInterval(() => {
    //   setCurrentSlide((prev) => (prev + 1) % slides.length);
    // }, 4000);
    // return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative overflow-hidden w-full group rounded-lg">
      <div
        className="flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full">
            {slide.content}
          </div>
        ))}
      </div>

      {/* Navigation Dots removed as there is only one slide */}

    </div>
  );
};

export default Header;

