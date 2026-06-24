import React, { useState, useEffect } from 'react';
import { assets } from '../assets/assets';

let cachedUploadedImages = [];

const Photos = () => {
  const [images, setImages] = useState([
    assets.about_image,
    assets.contact_image,
    assets.appointment_img,
    ...cachedUploadedImages
  ]);

  const [selectedIndex, setSelectedIndex] = useState(null);

  // Add keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, images.length]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newImages = files.map(file => URL.createObjectURL(file));
      cachedUploadedImages = [...cachedUploadedImages, ...newImages];
      setImages(prev => [...prev, ...newImages]);
    }
    // reset input so the same file can be uploaded again if needed
    e.target.value = null;
  };

  const openLightbox = (index) => {
    setSelectedIndex(index);
    document.body.style.overflow = 'hidden'; // prevent scrolling when modal is open
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    document.body.style.overflow = 'auto'; // restore scrolling
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mx-6 md:mx-10 my-4 transition-all duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Gallery</h2>
        
        <div>
          <label htmlFor="gallery-upload" className="cursor-pointer bg-primary text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-600 transition shadow-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            Upload Images
          </label>
          <input 
            type="file" 
            id="gallery-upload" 
            multiple 
            accept="image/*" 
            className="hidden" 
            onChange={handleImageUpload}
          />
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide items-center">
        {images.map((img, index) => (
          <img 
            key={index}
            onClick={() => openLightbox(index)}
            className="h-48 w-72 rounded-lg object-cover shadow-sm bg-gray-50 dark:bg-gray-700 flex-shrink-0 border border-gray-100 dark:border-gray-600 cursor-pointer hover:scale-[1.02] transition-transform duration-300" 
            src={img} 
            alt={`Gallery view ${index + 1}`} 
          />
        ))}
        {images.length === 0 && (
          <p className="text-gray-500 dark:text-gray-400">No images uploaded yet.</p>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] flex justify-center items-center bg-black/85 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Close Btn */}
          <button 
            className="absolute top-6 right-8 text-white/70 hover:text-white text-5xl p-2 z-[110] transition-colors"
            onClick={closeLightbox}
          >
            &times;
          </button>
          
          {/* Prev Btn */}
          <button 
            className="absolute left-4 md:left-12 text-white/70 hover:text-white p-4 text-5xl z-[110] transition-colors"
            onClick={showPrev}
          >
            &#10094;
          </button>

          {/* Current Image */}
          <img 
            src={images[selectedIndex]} 
            alt={`Expanded view ${selectedIndex + 1}`} 
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-md shadow-2xl transition-all duration-300" 
            onClick={(e) => e.stopPropagation()} 
          />

          {/* Next Btn */}
          <button 
            className="absolute right-4 md:right-12 text-white/70 hover:text-white p-4 text-5xl z-[110] transition-colors"
            onClick={showNext}
          >
            &#10095;
          </button>
          
          {/* Image Counter */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 font-medium tracking-wider bg-black/40 px-4 py-1.5 rounded-full text-sm">
             {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
};

export default Photos;
