import React from 'react';
import { Link } from 'react-router-dom';
import HomeImg from '../assets/Home.jpg';

function First() {
  return (
    <section className="bg-neutral-50 pt-28 md:pt-36 pb-4 md:pb-6 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        
        {/* Left Column - Content & Call to Actions */}
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
          {/* Pill Badge */}
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-600/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            Welcome to COC RSU
          </span>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-900 leading-tight tracking-tight mb-6">
            Worship God in <br className="hidden sm:inline" />
            <span className="text-amber-600 relative inline-block">
              Spirit
              <span className="absolute bottom-1 left-0 right-0 h-1 bg-amber-500/25 rounded-full"></span>
            </span>{" "}
            &{" "}
            <span className="text-amber-600 relative inline-block">
              Truth
              <span className="absolute bottom-1 left-0 right-0 h-1 bg-amber-500/25 rounded-full"></span>
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed mb-8 max-w-xl font-medium">
            We are the <strong className="text-neutral-900 font-bold">Church of Christ</strong> meeting at UWA, opposite College of Medical Sciences, RSU (Main Campus), Port Harcourt. Join us in fellowship, Bible study, and praise as we grow together in faith.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <Link to="/contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-amber-600 hover:bg-neutral-900 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95 text-center">
                Worship With Us
              </button>
            </Link>
            <Link to="/about" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto border-2 border-neutral-300 hover:border-amber-600 hover:text-amber-600 text-neutral-700 font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 active:scale-95 text-center bg-white">
                Learn More
              </button>
            </Link>
          </div>
        </div>

        {/* Right Column - Styled Floating Image Frame */}
        <div className="w-full lg:w-1/2 hidden lg:flex justify-center relative">
          <div className="relative w-full max-w-md h-[300px] sm:h-[400px]">
            {/* Background decorative blob */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-600/10 rounded-full blur-2xl"></div>

            {/* Main Image */}
            <img
              className="w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500 relative z-10"
              src={HomeImg}
              alt="RSU Church of Christ congregation"
            />

            {/* Floating Glassmorphism Badge */}
            <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-md border border-neutral-200/50 rounded-2xl p-4 shadow-xl flex items-center gap-3 transform hover:scale-105 transition-transform duration-300 z-20">
              <div className="text-left">
                <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">Lord's Day Service</p>
                <p className="text-sm font-extrabold text-neutral-800">Sunday 9:00 AM</p>
              </div>
            </div>

            {/* Top Right Floating Badge */}
            <div className="absolute -top-3 -right-3 bg-amber-500 text-white rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow-lg transform rotate-6 z-20 hover:scale-105 transition-transform duration-200 cursor-default">
              All Welcome
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default First;