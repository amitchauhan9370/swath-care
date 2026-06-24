import React, { useState, useRef, useEffect } from "react";
import Banner from "../components/Banner";
import Header from "../components/Header";
import SpecialityMenu from "../components/SpecialityMenu";
import TopDoctors from "../components/TopDoctors";
import Overview from "../components/Overview";
import Photos from "../components/Photos";
import Reviews from "../components/Reviews";

const Home = () => {
  const [activeTab, setActiveTab] = useState(null);

  const overviewRef = useRef(null);
  const photosRef = useRef(null);
  const reviewsRef = useRef(null);

  const scrollToSection = (ref, tabName) => {
    setActiveTab(tabName);
    if (ref.current) {
      // Offset required to prevent the section from hiding under the sticky tabs
      const yOffset = -100;
      const y = ref.current.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      // The threshold and rootMargin create an active zone to detect which element is currently being viewed
      rootMargin: "-120px 0px -60% 0px",
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id === "overview-section") setActiveTab("Overview");
          else if (entry.target.id === "photos-section") setActiveTab("Photos");
          else if (entry.target.id === "reviews-section") setActiveTab("Reviews");
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (overviewRef.current) observer.observe(overviewRef.current);
    if (photosRef.current) observer.observe(photosRef.current);
    if (reviewsRef.current) observer.observe(reviewsRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div>
      <Header />

      <SpecialityMenu />
      <TopDoctors />
      <Banner />

      {/* Sticky Tab Navigation Section */}
      <div
        className="sticky top-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md flex justify-start items-center gap-4 py-4 mt-6 px-6 md:px-10 border-b border-gray-100 dark:border-gray-800 shadow-sm transition-all"
      >
        <div
          onClick={() => scrollToSection(overviewRef, "Overview")}
          className={`px-6 py-2 rounded-full shadow-sm border hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-pointer ${activeTab === "Overview" ? "bg-primary border-primary text-white" : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-primary dark:text-blue-400"}`}
        >
          <p className="text-lg font-semibold">Overview</p>
        </div>

        <div
          onClick={() => scrollToSection(photosRef, "Photos")}
          className={`px-6 py-2 rounded-full shadow-sm border hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-pointer ${activeTab === "Photos" ? "bg-primary border-primary text-white" : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-primary dark:text-blue-400"}`}
        >
          <p className="text-lg font-semibold">Gallery</p>
        </div>

        <div
          onClick={() => scrollToSection(reviewsRef, "Reviews")}
          className={`px-6 py-2 rounded-full shadow-sm border hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-pointer ${activeTab === "Reviews" ? "bg-primary border-primary text-white" : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-primary dark:text-blue-400"}`}
        >
          <p className="text-lg font-semibold">Reviews</p>
        </div>
      </div>

      {/* Sections rendered sequentially on the page */}
      <div id="overview-section" ref={overviewRef} className="pt-8">
        <Overview />
      </div>

      <div id="photos-section" ref={photosRef} className="pt-8">
        <Photos />
      </div>

      <div id="reviews-section" ref={reviewsRef} className="pt-8 pb-12">
        <Reviews />
      </div>

    </div>
  );
};

export default Home;
