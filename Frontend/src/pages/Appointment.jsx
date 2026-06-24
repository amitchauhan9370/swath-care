import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";
import SlotSelector from "../components/SlotSelector";
import PatientReview from "../components/PatientReview";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol, token, backendUrl, getDoctorsData } =
    useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WEND", "THE", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [showReviewsModal, setShowReviewsModal] = useState(false);

  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = containerRef.current.scrollWidth;
    }
  }, [docSlots]);
  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo);
  };

  const checkSlotAvailable = (docInfo, slotDate, slotTime) => {
    if (!docInfo || !docInfo.slots_booked) return true; // if  docinfo is null
    return !docInfo.slots_booked?.[slotDate]?.includes(slotTime);
  };

  const getAvailableSlots = async () => {
    setDocSlots([]);

    const today = new Date();

    const generateSlotDate = (date) =>
      `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      // Set the start time
      if (i === 0) {
        currentDate.setHours(Math.max(currentDate.getHours() + 1, 10));
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
      }

      const timeSlots = [];

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        const slotDate = generateSlotDate(currentDate);
        const isAvailable = checkSlotAvailable(
          docInfo,
          slotDate,
          formattedTime
        );

        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime,
          isBooked: !isAvailable,
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      // If no available slots, add a placeholder
      if (timeSlots.length === 0) {
        timeSlots.push({ datetime: new Date(currentDate), time: false });
      }

      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }

    if (!slotTime) {
      return toast.error("Please select the slot time");
    }
    try {
      const date = docSlots[slotIndex][0].datetime;

      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("error:", error);
      toast.error(error.message);
    }
  };
  return (
    docInfo && (
      <div>
        {/* --------------Doctor Details ----------------- */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <img
              className="bg-blue-50 dark:bg-gray-700 w-full sm:max-w-72 rounded-lg"
              src={docInfo.image}
              alt=""
            />
          </div>

          <div className="flex-1 border border-gray-400 dark:border-gray-700 rounded-lg p-8 py-7 bg-white dark:bg-gray-800 mx-2 sm:mx-0 mt-[80px] sm:mt-0">
            {/* --------------- Doc info name , degree , experience      --------------- */}
            <p className="flex flex-wrap items-center gap-2 text-2xl font-medium text-gray-900 dark:text-white">
              {docInfo.name}
              <img className="w-5" src={assets.verified_icon} alt="" />
              
              {/* Doctor Rating Metrics */}
              {docInfo.averageRating > 0 && (
                <span 
                  onClick={() => setShowReviewsModal(true)}
                  className="flex items-center gap-1 text-sm bg-yellow-50 dark:bg-gray-700/50 hover:bg-yellow-100 dark:hover:bg-gray-700 transition cursor-pointer px-3 py-1.5 rounded-full border border-yellow-200 dark:border-gray-600 ml-2 shadow-sm"
                >
                   <span className="text-yellow-500 text-base leading-none">★</span>
                   <span className="font-semibold text-gray-800 dark:text-gray-200">{docInfo.averageRating}</span>
                   <span className="text-gray-500 dark:text-gray-400 ml-1">({docInfo.totalRatings} {docInfo.totalRatings === 1 ? 'review' : 'reviews'})</span>
                </span>
              )}
            </p>
            <div className="flex items-center gap-2 text-sm mt-1 text-gray-600 dark:text-gray-300">
              <p>
                {docInfo.degree} - {docInfo.speciality}
              </p>
              <button className=" py-0.5 px-2 border dark:border-gray-600 text-xs rounded-full">
                {docInfo.experience}{" "}
              </button>
            </div>

            {/* ------------- Doctor Avbout */}
            <div>
              <p className="flex items-center gap-1 text-sm font-medium text-gray-900 dark:text-white mt-3">
                About <img src={assets.info_icon} alt="" />
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[700px] mt-1">
                {docInfo.about ? docInfo.about.replace(/Dr\.?\s*Davis/gi, docInfo.name) : ""}
              </p>
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-medium mt-4">
              Appointment fee:{" "}
              <span className="text-gray-600 dark:text-gray-300">
                {currencySymbol}
                {docInfo.fees}
              </span>{" "}
            </p>
          </div>
        </div>

        {/* ---------- Booking slots */}

        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700 dark:text-gray-300">
          <p>Booking slots</p>
          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {docSlots.length &&
              docSlots.map((item, index) => (
                <div
                  onClick={() => setSlotIndex(index)}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                    slotIndex === index
                      ? "bg-primary text-white"
                      : "border border-gray-200 dark:border-gray-700"
                  }`}
                  key={index}
                >
                  <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                  <p>{item[0] && item[0].datetime.getDate()}</p>
                </div>
              ))}
          </div>

          <SlotSelector
            docSlots={docSlots}
            slotIndex={slotIndex}
            slotTime={slotTime}
            setSlotTime={setSlotTime}
          />
          <div className="flex flex-col sm:flex-row gap-4 my-5 items-center">
            <button
              onClick={async () => {
                if (!slotTime) {
                  return toast.error("Please select the slot time to check availability");
                }
                const toastId = toast.loading("Checking availability...");
                try {
                  const date = docSlots[slotIndex][0].datetime;
                  let day = date.getDate();
                  let month = date.getMonth() + 1;
                  let year = date.getFullYear();
                  const slotDate = day + "_" + month + "_" + year;

                  const { data } = await axios.get(backendUrl + '/api/doctor/list');
                  
                  if (data.success) {
                    const currentDoc = data.doctors.find(d => d._id === docId);
                    if (currentDoc && currentDoc.slots_booked && currentDoc.slots_booked[slotDate] && currentDoc.slots_booked[slotDate].includes(slotTime)) {
                      toast.update(toastId, { render: "Doctor is not available (Slot already booked!)", type: "error", isLoading: false, autoClose: 3000 });
                    } else {
                      toast.update(toastId, { render: `Doctor is available for selected slot: ${slotTime}`, type: "success", isLoading: false, autoClose: 3000 });
                    }
                  } else {
                    toast.update(toastId, { render: "Could not check availability", type: "error", isLoading: false, autoClose: 3000 });
                  }
                } catch (error) {
                  console.error(error);
                  toast.update(toastId, { render: "Error checking availability", type: "error", isLoading: false, autoClose: 3000 });
                }
              }}
              className="border border-primary text-primary text-sm font-medium px-10 py-3 rounded-full hover:bg-primary hover:text-white transition w-full sm:w-auto"
            >
              Check availability
            </button>
            <button
              onClick={bookAppointment}
              className="bg-primary hover:bg-blue-600 transition text-white text-sm font-medium px-10 py-3 rounded-full w-full sm:w-auto"
            >
              Book an appointment
            </button>
          </div>
        </div>

        {/* ------------------ Patient Reviews Modal ------------------ */}
        {showReviewsModal && (
          <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/60 backdrop-blur-sm p-4 sm:p-6" onClick={() => setShowReviewsModal(false)}>
             <div 
               className="relative bg-white dark:bg-gray-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-2 sm:p-8"
               onClick={(e) => e.stopPropagation()}
             >
                <button 
                  onClick={() => setShowReviewsModal(false)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-500 hover:text-gray-800 dark:text-gray-300 transition-colors cursor-pointer"
                >
                  ✕
                </button>
                <div className="mt-4 sm:mt-0">
                   <PatientReview docId={docId} docInfo={docInfo} />
                </div>
             </div>
          </div>
        )}

        {/* ------------------listing related doctors */}
        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>
    )
  );
};

export default Appointment;
