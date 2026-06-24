import React, { useState, useContext, useRef } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AppContext } from '../context/AppContext';

const PatientReview = ({ docId, docInfo }) => {
  const { token, userData, backendUrl, getDoctorsData } = useContext(AppContext);

  const [rating, setRating] = useState(0);
  const [reason, setReason] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const formRef = useRef(null);

  const badReasons = ["Long wait time", "Unprofessional staff", "Poor facility", "Expensive", "Doctor behavior"];
  const goodReasons = ["Great doctor", "Excellent facility", "Caring staff", "Short wait time", "Cleanliness"];

  const handleAiWrite = () => {
    if (rating === 0) {
      return toast.warn("Please select a rating first.");
    }
    if (!reason) {
      return toast.warn("Please select a specific reason first.");
    }
    
    let generatedText = "";
    if (rating <= 3) {
       generatedText = `Unfortunately, my experience was less than ideal. Specifically, I was quite disappointed by the ${reason.toLowerCase()}. I hope the management takes this feedback to improve their services soon.`;
    } else {
       generatedText = `I had a truly wonderful experience! I was particularly impressed by the ${reason.toLowerCase()}. The level of care is outstanding, and I highly recommend this facility to everyone.`;
    }
    setReviewText(generatedText);
  };

  const handleEdit = (review) => {
    setEditingReviewId(true);
    setRating(review.rating);
    
    // Extract reason from review text if we previously prepended it
    let displayReview = review.review;
    if (displayReview && displayReview.startsWith("[")) {
       const closeParen = displayReview.indexOf("]");
       if (closeParen !== -1) {
          setReason(displayReview.substring(1, closeParen));
          setReviewText(displayReview.substring(closeParen + 1).trim());
       } else {
          setReviewText(displayReview);
          setReason("");
       }
    } else {
       setReviewText(displayReview);
       setReason("");
    }
    
    setOpenDropdownId(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDelete = async (review) => {
    if (window.confirm("Are you sure you want to delete your review?")) {
      try {
        const { data } = await axios.post(
          backendUrl + "/api/user/delete-review",
          { docId },
          { headers: { token } }
        );

        if (data.success) {
          toast.success(data.message);
          setOpenDropdownId(null);
          await getDoctorsData();
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        console.error(error);
        toast.error(error.response?.data?.message || "An error occurred.");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      return toast.warn("Please log in to submit a review.");
    }
    if (rating === 0) {
      return toast.warn("Please select a star rating.");
    }
    if (!reviewText) {
      return toast.warn("Please write your experience or use AI to generate it.");
    }

    // Since backend does not accept reason natively, we prepend it to the review text visually if it exists
    const finalReviewText = reason ? `[${reason}] ${reviewText}` : reviewText;

    try {
      setIsSubmitting(true);
      const { data } = await axios.post(
        backendUrl + "/api/user/rate-doctor",
        { docId, rating, review: finalReviewText },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(editingReviewId ? "Review updated successfully." : "Thank you! Your review has been submitted.");
        setRating(0);
        setReason("");
        setReviewText("");
        setEditingReviewId(null);
        await getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "An error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentReasons = rating > 0 ? (rating <= 3 ? badReasons : goodReasons) : [];
  const questionText = rating > 0 ? (rating <= 3 ? "What went wrong?" : "What did you love?") : "";

  // Dynamic time display
  const timeAgo = (date) => {
    if (!date) return "Just now";
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval >= 1) return Math.floor(interval) + " minutes ago";
    return "Just now";
  };

  return (
    <div className="w-full transition-all duration-300">
      
      {/* Review Submission Form */}
      <div ref={formRef} className="mb-10 p-6 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 border-b border-gray-200 dark:border-gray-600 pb-4">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 sm:mb-0">Rate & Review Dr. {docInfo.name.split("Dr. ")[1] || docInfo.name}</h3>
          
          {/* Overall Rating Display */}
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
            <span className="text-2xl text-[#ff5a1f]">★</span>
            <div>
              <p className="font-bold text-gray-800 dark:text-white text-lg leading-none">{docInfo.averageRating || 0} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">/ 5</span></p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Based on {docInfo.totalRatings || 0} reviews</p>
            </div>
          </div>
        </div>
        
        {!token ? (
           <p className="text-gray-600 dark:text-gray-300">Please login to share your experience and feedback with us.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Star Rating */}
            <div className="mb-5">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rate your experience</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg 
                    key={star}
                    onClick={() => { setRating(star); setReason(""); setReviewText(""); }}
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    className={`w-9 h-9 cursor-pointer transition-colors duration-200 ${star <= rating ? "text-[#ff5a1f]" : "text-gray-300 dark:text-gray-600"}`}
                  >
                    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Reasons Selection */}
            {rating > 0 && (
              <div className="mb-5 transition-all duration-300 animate-fadeIn">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">{questionText}</p>
                <div className="flex flex-wrap gap-2">
                  {currentReasons.map((r, idx) => (
                    <span 
                      key={idx}
                      onClick={() => setReason(r)}
                      className={`px-4 py-1.5 text-sm rounded-full border cursor-pointer font-medium transition-all duration-200 ${reason === r ? 'bg-primary text-white border-primary shadow-sm' : 'bg-white text-gray-600 border-gray-300 hover:border-primary/50 dark:bg-gray-800 dark:border-gray-500 dark:text-gray-300'}`}
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Textarea & AI Write */}
            {(reason || rating > 0) && (
              <div className="mb-5 transition-all duration-300 animate-fadeIn">
                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-2 gap-2">
                   <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Tell us about your experience</p>
                   <button 
                     type="button" 
                     onClick={handleAiWrite}
                     disabled={!reason}
                     className={`text-xs px-3 py-1.5 rounded-full font-bold flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto shadow-sm ${reason ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-300' : 'bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-800'}`}
                   >
                     ✨ Let AI write
                   </button>
                 </div>
                 <textarea
                   value={reviewText}
                   onChange={(e) => setReviewText(e.target.value)}
                   rows="4"
                   className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:text-white transition-all shadow-inner resize-none"
                   placeholder="Write your review here..."
                 ></textarea>
              </div>
            )}

            <button 
              type="submit"
              disabled={isSubmitting || !reviewText}
              className={`px-8 py-2.5 rounded-full font-medium transition-all shadow-sm w-full sm:w-auto ${isSubmitting || !reviewText ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500' : 'bg-primary text-white hover:bg-blue-600 cursor-pointer hover:shadow-md'}`}
            >
              {isSubmitting ? "Submitting..." : (editingReviewId ? 'Update Review' : 'Submit Review')}
            </button>
            {editingReviewId && (
              <button 
                type="button"
                onClick={() => {
                  setEditingReviewId(null);
                  setRating(0);
                  setReason("");
                  setReviewText("");
                }}
                className="ml-0 sm:ml-4 mt-3 sm:mt-0 px-8 py-2.5 rounded-full font-medium transition-all shadow-sm w-full sm:w-auto bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </form>
        )}
      </div>

      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 border-b dark:border-gray-700 pb-2">User Reviews</h2>

      {/* Filters */}
      {docInfo.ratings && docInfo.ratings.length > 0 && (
         <div className="flex gap-4 mb-8">
            <button className="px-5 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md text-sm cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition">Relevant</button>
            <button className="px-5 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md text-sm cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition">Latest</button>
            <button className="px-5 py-2 bg-blue-50 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400 rounded-md text-sm cursor-pointer border border-blue-100 dark:border-blue-800 font-medium tracking-wide">High to Low</button>
         </div>
      )}

      <div className="flex flex-col gap-10">
        {docInfo.ratings && docInfo.ratings.length > 0 ? (
          docInfo.ratings.slice().reverse().map((r, idx) => {
             // Extract Reason if we prepended it like "[Caring staff] Was very good..."
             let displayReason = "";
             let displayReview = r.review;
             if (displayReview && displayReview.startsWith("[")) {
                const closeParen = displayReview.indexOf("]");
                if (closeParen !== -1) {
                   displayReason = displayReview.substring(1, closeParen);
                   displayReview = displayReview.substring(closeParen + 1).trim();
                }
             }

             return (
              <div key={idx} className="border-b border-gray-100 dark:border-gray-700 pb-10 last:border-0 relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xl dark:bg-gray-700 dark:text-gray-200 border border-primary/20 shadow-sm">
                        {r.userName ? r.userName[0].toUpperCase() : "U"}
                     </div>
                     <p className="font-bold text-xl text-gray-900 dark:text-white">{r.userName || "Anonymous Patient"}</p>
                  </div>
                  <div className="flex items-center gap-6 text-gray-500 dark:text-gray-400 text-sm font-light relative">
                     <span>{timeAgo(r.date)}</span>
                     
                     {userData && userData._id === r.userId && (
                       <div className="relative">
                         <svg 
                           onClick={() => setOpenDropdownId(openDropdownId === idx ? null : idx)}
                           xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 cursor-pointer hover:text-gray-800 dark:hover:text-white transition"
                         >
                           <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                         </svg>
                         {openDropdownId === idx && (
                           <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-10">
                             <ul className="py-1">
                               <li 
                                 onClick={() => handleEdit(r)}
                                 className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-gray-700 dark:text-gray-300"
                               >
                                 Edit
                               </li>
                               <li 
                                 onClick={() => handleDelete(r)}
                                 className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-red-600 dark:text-red-400"
                               >
                                 Delete
                               </li>
                             </ul>
                           </div>
                         )}
                       </div>
                     )}
                  </div>
                </div>

                <div className="flex text-[#ff5a1f] mb-4 text-2xl gap-1">
                   {[1, 2, 3, 4, 5].map(star => (
                     <span key={star} className={star <= r.rating ? "text-[#ff5a1f]" : "text-gray-200 dark:text-gray-700"}>★</span>
                   ))}
                </div>

                {displayReason && (
                  <div className="flex items-center gap-2 w-fit border border-gray-200 dark:border-gray-600 rounded-full px-4 py-1 mb-5 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-green-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9v.75h3.382a2.25 2.25 0 012.247 2.115l.659 7.907a2.25 2.25 0 01-2.244 2.433L6.035 22.2M14.25 9h-4.5m4.5 0c.828 0 1.5-.672 1.5-1.5V4.5A2.25 2.25 0 0013.5 2.25h-1.5c-1.22 0-2.25.99-2.25 2.222V7.5M14.25 9V7.5" />
                    </svg>
                    <span>{displayReason}</span>
                  </div>
                )}

                <p className="text-gray-800 dark:text-gray-200 leading-[1.8] lg:text-[15px] text-sm mb-4">
                  "{displayReview}"
                </p>
                
                <button className="text-[#207cff] font-semibold text-sm hover:underline mt-1 bg-transparent border-none cursor-pointer">
                  READ MORE
                </button>
              </div>
          );
          })
        ) : (
          <p className="text-gray-500 dark:text-gray-400 italic">No reviews yet. Be the first to leave a review!</p>
        )}
      </div>
    </div>
  );
};

export default PatientReview;
