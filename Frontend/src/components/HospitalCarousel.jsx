import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { useState, useEffect } from "react";

const hospitalData = [
  {
    name: "Navgeevan Multispeciality Hospital",
    image: assets.about_image,
  },
  {
    name: "Sunrise Medical Center",
    image: assets.contact_image,
  },
  {
    name: "Apollo Care Clinic",
    image: assets.header_img,
  },
];

const HospitalCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % hospitalData.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      id="hospital-carousel"
      className="flex flex-col items-center gap-4 py-16 text-gray-800 "
    >
      <h1 className="text-3xl font-medium">Hospitals That Manage This Software</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Click to view all doctors from our partner hospitals and schedule your appointment today.
      </p>
      <div className="flex sm:justify-center gap-4 pt-5 w-full">
        <Link
          onClick={() => scrollTo(0, 0)}
          className="flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500 ease-in-out"
          to={`/doctors`}
        >
          <img
            className="w-48 sm:w-64 mb-2 bg-blue-50 dark:bg-gray-700 rounded-lg shadow-md transition-opacity duration-1000 ease-in-out opacity-100"
            src={hospitalData[currentIndex].image}
            alt={hospitalData[currentIndex].name}
          />
          <p className="font-semibold text-sm mt-2">{hospitalData[currentIndex].name}</p>
        </Link>
      </div>
      <div className="flex gap-2 mt-4">
        {hospitalData.map((_, idx) => (
          <div
            key={idx}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-primary scale-125' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HospitalCarousel;
