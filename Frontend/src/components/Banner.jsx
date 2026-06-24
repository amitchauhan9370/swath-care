import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Banner = () => {
  const navigate = useNavigate();
  const { token } = useContext(AppContext);

  return (
    <div className="flex bg-blue-50 dark:bg-gray-700 rounded-lg px-6 sm:px10 md:px-15 lg:px-12 my-20 md:mx-10">
      {/*---------------- left-side ---------------- */}
      <div className="flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5">
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-gray-900 dark:text-white">
          <p>Book Appointment </p>
          <p className="mt-4">With 100+ Trusted Doctors</p>
        </div>

        {!token && (
          <button
            onClick={() => {
              navigate(`/login`);
              scrollTo(0, 0);
            }}
            className="bg-primary text-sm sm:text-base text-white px-8 py-3 rounded-full mt-6 hover:scale-105 transition-all outline-none border border-transparent dark:border-gray-600 shadow-sm"
          >
            Create account
          </button>
        )}
      </div>

      {/*---------------- right-side ---------------- */}
      <div className="hidden md:block md:w-1/2 lg:w-[370px] relative">
        <img
          className="w-full absolute bottom-0 right-0 max-w-md "
          src={assets.appointment_img}
          alt=""
        />
      </div>
    </div>
  );
};

export default Banner;
