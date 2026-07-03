import React from 'react';
import { Link } from 'react-router-dom';

function Second(props) {
  return (
    <section className="bg-neutral-50 py-8 md:py-12 relative overflow-hidden border-t border-neutral-100">
      {/* Subtle background accents */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6">

        {/* Section Tag */}
        <div className="flex justify-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-neutral-200 shadow-sm text-xs font-bold uppercase tracking-widest text-amber-700">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            Who We Are
          </span>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">

          {/* LEFT — Stacked Image Composition */}
          <div className="w-full lg:w-1/2 hidden lg:flex justify-center">
            <div className="relative w-full max-w-sm">

              {/* Large main image */}
              <img
                className="relative z-10 w-full h-[420px] object-cover rounded-3xl shadow-2xl border-4 border-white"
                src={props.img1}
                alt="Church of Christ congregation"
              />

              {/* Floating Quote Card */}
              <div className="absolute -bottom-6 -right-6 z-20 bg-white rounded-2xl shadow-xl border border-neutral-100 p-5 max-w-[200px] flex items-center justify-center text-center">
                <p className="text-xs font-bold text-neutral-800 uppercase tracking-wider leading-relaxed">
                  We are Christians, children of God
                </p>
              </div>


              {/* Gold accent dot grid */}
              <div className="absolute -bottom-8 -left-8 grid grid-cols-4 gap-1.5 opacity-30 pointer-events-none">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-amber-600"></div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Rich Content Block */}
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-900 leading-tight tracking-tight mb-6">
              Welcome to the Campus{' '}
              <span className="text-amber-600">Church of Christ</span>, UST
            </h2>

            <p className="text-base md:text-lg text-neutral-600 leading-relaxed font-medium mb-8">
              We follow the <strong className="text-neutral-900">New Testament pattern of worship</strong> as directed by Christ through the Apostles. As part of the Body of Christ or even as a first-time visitor, we hope you will feel at home and be encouraged in your spiritual journey.
            </p>

            {/* 3 Pillars Horizontal Dividers */}
            <div className="w-full space-y-0 divide-y divide-neutral-200 border-y border-neutral-200 mb-8">
              <div className="py-4">
                  <h4 className="font-bold text-neutral-900 text-sm">Biblical Worship</h4>
                  <p className="text-neutral-500 text-xs leading-relaxed mt-0.5">Grounded solely in the New Testament pattern given by Christ and His apostles.</p>
              </div>

              <div className="py-4">
                  <h4 className="font-bold text-neutral-900 text-sm">Vibrant Fellowship</h4>
                  <p className="text-neutral-500 text-xs leading-relaxed mt-0.5">A growing community of believers shining as light and sharing the love of Christ on campus and beyond.</p>
              </div>

              <div className="py-4">
                  <h4 className="font-bold text-neutral-900 text-sm">A Place to Belong</h4>
                  <p className="text-neutral-500 text-xs leading-relaxed mt-0.5">Whether you are a long-time member or a first-time visitor, you are valued and welcomed with open arms.</p>
              </div>
            </div>

            {/* Bible Quote */}
            <p className="text-xs italic text-neutral-500 border-l-4 border-amber-500 pl-3 mb-8 font-semibold">
              "The churches of Christ salute you." — Romans 16:16
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link to="/contact">
                <button className="bg-amber-600 hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95">
                  Contact Us
                </button>
              </Link>
              <Link to="/about">
                <button className="border-2 border-neutral-300 hover:border-amber-600 hover:text-amber-600 text-neutral-700 font-bold text-xs uppercase tracking-wider px-7 py-3 rounded-full transition-all duration-300 bg-white hover:-translate-y-0.5 active:scale-95">
                  Our Beliefs
                </button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Second;