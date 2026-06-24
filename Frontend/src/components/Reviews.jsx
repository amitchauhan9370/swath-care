import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const Reviews = () => {
  const { token, userData, reviews, setReviews } = useContext(AppContext);

  const [rating, setRating] = useState(0);
  const [reason, setReason] = useState("");
  const [reviewText, setReviewText] = useState("");
  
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
    setEditingReviewId(review.id);
    setRating(review.rating);
    setReason(review.reason || "");
    setReviewText(review.review);
    setOpenDropdownId(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDelete = (id) => {
    setReviews(reviews.filter(r => r.id !== id));
    setOpenDropdownId(null);
    toast.success("Review deleted successfully.");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return toast.warn("Please select a star rating.");
    if (!reviewText) return toast.warn("Please write your experience or use AI to generate it.");
    
    if (editingReviewId) {
       setReviews(reviews.map(r => r.id === editingReviewId ? { ...r, rating, reason, review: reviewText } : r));
       setEditingReviewId(null);
       toast.success("Review updated successfully.");
    } else {
       const newReview = {
         id: Date.now(),
         rating,
         reason,
         review: reviewText,
         userName: userData ? userData.name : "Anonymous Patient",
         image: userData && userData.image ? userData.image : "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"
       };
       setReviews([newReview, ...reviews]);
       toast.success("Thank you! Your review has been submitted.");
    }
    setRating(0);
    setReason("");
    setReviewText("");
  };

  const currentReasons = rating > 0 ? (rating <= 3 ? badReasons : goodReasons) : [];
  const questionText = rating > 0 ? (rating <= 3 ? "What went wrong?" : "What did you love?") : "";

  // Dynamic time display
  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - date) / 1000);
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

  // Calculate overall rating dynamically
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1) : 0;

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mx-6 md:mx-10 my-4 transition-all duration-300">
      
      {/* Review Submission Form */}
      <div ref={formRef} className="mb-10 p-6 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 border-b border-gray-200 dark:border-gray-600 pb-4">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 sm:mb-0">Rate & Review</h3>
          
          {/* Overall Rating Display */}
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
            <span className="text-2xl text-yellow-500">★</span>
            <div>
              <p className="font-bold text-gray-800 dark:text-white text-lg leading-none">{averageRating} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">/ 5</span></p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Based on {totalReviews} reviews</p>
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
                    className={`w-9 h-9 cursor-pointer transition-colors duration-200 ${star <= rating ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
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
            {reason && (
              <div className="mb-5 transition-all duration-300 animate-fadeIn">
                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-2 gap-2">
                   <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Tell us about your experience</p>
                   <button 
                     type="button" 
                     onClick={handleAiWrite}
                     className="text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-3 py-1.5 rounded-full font-bold flex items-center justify-center gap-1.5 transition-colors dark:bg-indigo-900/40 dark:text-indigo-300 shadow-sm self-start sm:self-auto"
                   >
                     ✨ Let AI write
                   </button>
                 </div>
                 <textarea
                   value={reviewText}
                   onChange={(e) => setReviewText(e.target.value)}
                   rows="4"
                   className="w-full border border-gray-300 dark:border-gray-600 rounded-xl p-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:bg-gray-800 dark:text-white transition-all shadow-inner"
                   placeholder="Write your review here..."
                 ></textarea>
              </div>
            )}

            <button 
              type="submit"
              disabled={!reviewText}
              className={`px-8 py-2.5 rounded-full font-medium transition-all shadow-sm w-full sm:w-auto ${reviewText ? 'bg-primary text-white hover:bg-blue-600 cursor-pointer hover:shadow-md' : 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'}`}
            >
              {editingReviewId ? 'Update Review' : 'Submit Review'}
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
                className="ml-4 px-8 py-2.5 rounded-full font-medium transition-all shadow-sm w-full sm:w-auto bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </form>
        )}
      </div>

      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">User Reviews</h2>

      {/* Filters */}
      <div className="flex gap-4 mb-8">
         <button className="px-5 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md text-sm cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition">Relevant</button>
         <button className="px-5 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md text-sm cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition">Latest</button>
         <button className="px-5 py-2 bg-blue-50 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400 rounded-md text-sm cursor-pointer border border-blue-100 dark:border-blue-800 font-medium tracking-wide">High to Low</button>
      </div>

      <div className="flex flex-col gap-10">
        {reviews.map((r) => (
          <div key={r.id} className="border-b border-gray-100 dark:border-gray-700 pb-10 last:border-0">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                 <img src={r.image || "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop"} alt={r.userName} className="w-12 h-12 rounded-lg object-cover shadow-sm bg-gray-200 dark:bg-gray-700" />
                 <p className="font-bold text-xl text-gray-900 dark:text-white">{r.userName}</p>
              </div>
              <div className="flex items-center gap-6 text-gray-500 dark:text-gray-400 text-sm font-light relative">
                 <span>{r.id ? timeAgo(r.id) : r.time || "1 hour"}</span>
                 {userData && userData.name === r.userName && (
                   <div className="relative">
                     <svg 
                       onClick={() => setOpenDropdownId(openDropdownId === r.id ? null : r.id)}
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 cursor-pointer hover:text-gray-800 dark:hover:text-white transition"
                     >
                       <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                     </svg>
                     {openDropdownId === r.id && (
                       <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-10">
                         <ul className="py-1">
                           <li 
                             onClick={() => handleEdit(r)}
                             className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-gray-700 dark:text-gray-300"
                           >
                             Edit
                           </li>
                           <li 
                             onClick={() => handleDelete(r.id)}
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

            {r.reason && (
              <div className="flex items-center gap-2 w-fit border border-gray-200 dark:border-gray-600 rounded-full px-4 py-1 mb-5 text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-green-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9v.75h3.382a2.25 2.25 0 012.247 2.115l.659 7.907a2.25 2.25 0 01-2.244 2.433L6.035 22.2M14.25 9h-4.5m4.5 0c.828 0 1.5-.672 1.5-1.5V4.5A2.25 2.25 0 0013.5 2.25h-1.5c-1.22 0-2.25.99-2.25 2.222V7.5M14.25 9V7.5" />
                </svg>
                <span>{r.reason}</span>
              </div>
            )}

            <p className="text-gray-800 dark:text-gray-200 leading-[1.8] lg:text-[15px] text-sm mb-4">
              "{r.review}"
            </p>
            
            <button className="text-[#207cff] font-semibold text-sm hover:underline mt-1 bg-transparent border-none cursor-pointer">
              READ MORE
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
