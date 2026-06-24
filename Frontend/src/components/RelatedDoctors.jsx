import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ docId, speciality }) => {
  const { doctors } = useContext(AppContext);
  const [relDoc, setRelDocs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId
      );
      setRelDocs(doctorsData);
    }
  }, [doctors, docId, speciality]);

  return (
    <div className="flex flex-col items-center gap-4 mp-16 text-gray-900 dark:text-gray-200 md:mx-10">
      <h1 className="text-3xl font-medium dark:text-white">Related Doctors</h1>
      <p className="sm:w-1/3 text-center text-sm dark:text-gray-300">
        Simply browse through our extensive list of trusted doctors.
      </p>
      {/* gridTemplateColumns */}
      <div className="w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0 ">
        {relDoc.slice(0, 5).map((item, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              scrollTo(0, 0);
            }}
            className="border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl overflow-hidden cursor-pointer hover:scale-110 transition-all duration-500"
            key={index}
          >
            <img className="bg-blue-50 dark:bg-gray-700" src={item.image} alt="" />
            <div className="p-4">
              <div
                className={`flex items-center gap-2 text-sm text-center ${
                  item.available ? " text-green-500" : "text-gray-500"
                } `}
              >
                <p
                  className={`w-2 h-2 ${
                    item?.available ? " bg-green-500" : "bg-gray-500"
                  }  rounded-full`}
                ></p>{" "}
                <p>{item.available ? "Available" : "Not Available"}</p>
              </div>
              <p className="text-gray-900 dark:text-white text-lg font-medium ">{item.name}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{item.speciality}</p>
              {item.averageRating > 0 && (
                 <div className="mt-2 flex items-center gap-1 text-sm bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 w-fit px-2 py-0.5 rounded-md border border-yellow-100 dark:border-yellow-800">
                   <span>★</span>
                   <span className="font-semibold">{item.averageRating}</span>
                   <span className="text-xs text-yellow-500/80">({item.totalRatings})</span>
                 </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          navigate("/doctors");
          scrollTo(0, 0);
        }}
        className="bg-blue-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-12 py-3 rounded-full mt-10 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        See All Doctors
      </button>
    </div>
  );
};

export default RelatedDoctors;
