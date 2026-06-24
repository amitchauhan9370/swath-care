import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MoveUpOnRender from "../components/MoveUpOnRender";

const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData, userData } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  
  // Rating modal state
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingDocId, setRatingDocId] = useState(null);
  const [ratingValue, setRatingValue] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const navigate = useNavigate();
  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  const months = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const slotDateFormat = (slotDate) => {
    const dataArray = slotDate.split("_");
    return (
      dataArray[0] + " " + months[Number(dataArray[1])] + " " + dataArray[2]
    );
  };

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: { token },
      });

      if (data.success) {
        setAppointments(data.appointments.reverse());
      }
    } catch (error) {
      console.log("error:", error);
      toast.error(error.message);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancle-appointment",
        { appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("error:", error);
      toast.error(error.message);
    }
  };

  // handle razorpay payment
  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Appointment payment",
      description: "Appointment Payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const { data } = await axios.post(
            backendUrl + "/api/user/verify-razorpay",
            response,
            { headers: { token } }
          );
          if (data.success) {
            getUserAppointments();
            navigate("/my-appointments");
          }
        } catch (error) {
          console.log("error:", error);
          toast.error(error.message);
        }
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.open();
  };

  // handle razorpay payment
  const appointmentRazorpay = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/payment-razorpay",
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        initPay(data.order);
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.log("error:", error);
      toast.error(error.message);
    }
  };

  // handle rating submission
  const submitRating = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/rate-doctor",
        { docId: ratingDocId, rating: ratingValue, review: reviewText },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        setShowRatingModal(false);
        setReviewText("");
        setRatingValue(5);
        getDoctorsData(); // Refresh to update average rating in context
        getUserAppointments(); // Refresh current user's appointments to trigger 'Rated' state
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("error:", error);
      toast.error(error.message);
    }
  };

  //handle navigation
  const handleNavigation = (docId) => {
    navigate(`/appointment/${docId}`);
  };

  return (
    <div>
      <p className="pb-3 mt-12 font-medium text-zinc-700 dark:text-zinc-300 border-b dark:border-gray-700">
        My appointments
      </p>

      <MoveUpOnRender id="my-appointments">
        {appointments.map((item, index) => {
          const hasRated = item?.docData?.ratings?.some(r => r.userId === userData?._id);

          return (
          <div
            className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b dark:border-gray-700"
            key={index}
          >
            <div onClick={() => handleNavigation(item?.docData?._id)}>
              <img
                className="w-32 bg-indigo-50 dark:bg-gray-700 cursor-pointer hover:opacity-80 transition"
                src={item?.docData?.image}
                alt=""
              />
            </div>
            <div className="flex-1 text-sm text-zinc-500 dark:text-zinc-400">
              <p className="text-neutral-800 dark:text-neutral-200 font-semibold text-lg cursor-pointer hover:underline" onClick={() => handleNavigation(item?.docData?._id)}>
                {item?.docData?.name}
              </p>
              <p>{item?.docData?.speciality}</p>
              <p className="text-zinc-700 dark:text-zinc-300 font-medium mt-1">Address:</p>
              <p className="text-xs">{item?.docData?.address?.line1}</p>
              <p className="text-xs">{item?.docData?.address?.line2 || item?.docData?.address?.line1}</p>
              <p className="text-xs mt-1">
                <span className="text-sm text-neutral-700 dark:text-neutral-300 font-medium">
                  Date & Time :
                </span>
                {slotDateFormat(item?.slotDate)} | {item.slotTime}
              </p>
            </div>
            <div></div>

            <div className="flex flex-col gap-2 justify-end">
              {!item.cancelled && item.payment && !item.isCompleted && (
                <button className="text-sm text-stone-500 dark:text-gray-400 text-center sm:min-w-48 py-2 border dark:border-gray-700 bg-indigo-50 dark:bg-gray-800">
                  Paid
                </button>
              )}
              {!item.cancelled && !item.payment && !item.isCompleted && (
                <button
                  onClick={() => appointmentRazorpay(item?._id)}
                  className="text-sm text-stone-500 dark:text-gray-400 text-center sm:min-w-48 py-2 border dark:border-gray-700 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all duration-300"
                >
                  Pay Online
                </button>
              )}
              {!item.cancelled && !item.isCompleted && (
                <button
                  onClick={() => cancelAppointment(item._id)}
                  className="text-sm text-stone-500 dark:text-gray-400 text-center sm:min-w-48 py-2 border dark:border-gray-700 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 transition-all duration-300"
                >
                  Cancel Appointment
                </button>
              )}

              {item.cancelled && !item.isCompleted && (
                <button className="sm:min-w-48 py-2 border border-red-500 rounded text-red-500">
                  Appointment cancelled
                </button>
              )}
              {item.isCompleted && (
                <>
                  <button className="sm:min-w-48 py-2 border border-green-500 rounded text-green-500 bg-green-50 dark:bg-gray-800">
                    Completed
                  </button>
                  {!hasRated ? (
                    <button 
                      onClick={() => {
                         setRatingDocId(item.docData._id);
                         setShowRatingModal(true);
                      }}
                      className="sm:min-w-48 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded font-medium shadow-sm transition"
                    >
                      Rate Doctor ⭐
                    </button>
                  ) : (
                    <button 
                      disabled
                      className="sm:min-w-48 py-2 bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded font-medium shadow-sm cursor-not-allowed border dark:border-gray-600"
                    >
                      Rated
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        )})}
      </MoveUpOnRender>

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-[90%] sm:w-96">
             <h3 className="text-xl font-medium mb-4 text-gray-900 dark:text-white">Rate your Doctor</h3>
             
             <div className="flex gap-2 mb-4 justify-center py-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                {[1,2,3,4,5].map(star => (
                   <button 
                     key={star} 
                     onClick={() => setRatingValue(star)} 
                     className={`text-4xl hover:scale-110 transition-transform ${star <= ratingValue ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                   >
                      ★
                   </button>
                ))}
             </div>

             <textarea 
               className="w-full border p-3 rounded mb-4 focus:ring-2 focus:ring-primary outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400" 
               rows="4" 
               placeholder="Write your review here (Optional)..."
               value={reviewText}
               onChange={e => setReviewText(e.target.value)}
             />

             <div className="flex justify-end gap-3 mt-2">
               <button 
                  onClick={() => setShowRatingModal(false)} 
                  className="px-5 py-2 border dark:border-gray-600 rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
               <button 
                  onClick={submitRating} 
                  className="px-5 py-2 bg-primary text-white rounded hover:bg-blue-600 shadow-sm transition"
                >
                  Submit Rating
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
