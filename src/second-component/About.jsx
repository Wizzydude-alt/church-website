import React from 'react';
import { Link } from 'react-router-dom';

function About(props) {
  return (
    <section className="pt-28 md:pt-32 pb-12 md:pb-20 px-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Left Column - Text Details */}
        <div className="w-full md:w-1/2 flex flex-col items-start">
          <span className="bg-amber-600/10 text-amber-700 font-bold uppercase tracking-wider text-xs px-3.5 py-1.5 rounded-full mb-4">
            About Us
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight mb-6">
            Who are the churches of Christ?
          </h2>
          <div className="text-neutral-600 text-sm md:text-base leading-relaxed space-y-4 font-medium">
            <p>
              We are undenominational and have no central headquarters or president. The head of the church is no other than Jesus Christ <strong className="text-neutral-800 font-bold">(Ephesians 1:22-23)</strong>.
            </p>
            <p>
              Each congregation of the churches of Christ is autonomous, and it is the Word of Christ that unites us into one faith <strong className="text-neutral-800 font-bold">(Ephesians 4:3-6)</strong>. We follow the teachings of Jesus Christ and His holy Apostles, not the teachings and traditions of men.
            </p>
            <p className="font-extrabold text-neutral-900 border-l-4 border-amber-500 pl-3 italic text-lg">
              We are Christians Only!!!
            </p>
          </div>

          <Link to="/" className="mt-8">
            <button className="bg-neutral-900 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
              Back to Home
            </button>
          </Link>
        </div>

        {/* Right Column - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            className="w-full max-w-md md:max-w-none h-80 md:h-[26rem] object-cover rounded-2xl shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500"
            src={props.img1}
            alt="About us illustration"
          />
        </div>
      </div>
    </section>
  );
}

export default About;