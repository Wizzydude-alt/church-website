import React from 'react';
import { Link } from 'react-router-dom';

function Fourth(props) {
  return (
    <section className="bg-white py-10 md:py-16 px-6 relative overflow-hidden border-t border-neutral-100">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-14 lg:gap-20">

        {/* RIGHT — Image with layered styling */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative w-full max-w-sm">
            {/* Offset gold frame */}
            <div className="absolute inset-0 bg-amber-600/10 rounded-3xl translate-x-4 translate-y-4 pointer-events-none"></div>

            <img
              className="relative z-10 w-full h-[380px] object-cover rounded-3xl shadow-xl border-4 border-white hover:scale-[1.02] transition-transform duration-500"
              src={props.img1}
              alt="Church of Christ RSU campus"
            />

            {/* Floating scripture reference */}
            <div className="absolute -bottom-5 -left-5 z-20 bg-amber-600 text-white rounded-2xl px-5 py-3 shadow-xl">
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-100 mb-0.5">Our Commission</p>
              <p className="text-sm font-black font-serif">Matthew 28:19-20</p>
            </div>
          </div>
        </div>

        {/* LEFT — Rich Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-600 mb-3">
            Our Mission
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-900 leading-tight tracking-tight mb-4">
            Spreading the{' '}
            <span className="text-amber-600">Truth</span>{' '}
            of the Gospel
          </h2>
          <div className="w-16 h-1 bg-amber-500 rounded-full mb-6"></div>

          <p className="text-neutral-600 text-base md:text-lg leading-relaxed font-medium mb-8">
            We are certain like never before to bring the truth to ourselves and the world — sharing the Word of God in Spirit and in Truth as Jesus commanded. It's not just an activity; it's our duty, our responsibility, and our mission as followers of Christ.
          </p>

          {/* Three commitment pillars */}
          <div className="w-full space-y-0 divide-y divide-neutral-100 border-y border-neutral-100 mb-8">
            <div className="py-4">
              <h4 className="font-bold text-neutral-900 text-sm">Go Into All The World</h4>
              <p className="text-neutral-500 text-xs leading-relaxed mt-0.5">
                Preaching the Gospel to every creature on campus and beyond, as commanded in Mark 16:15.
              </p>
            </div>

            <div className="py-4">
              <h4 className="font-bold text-neutral-900 text-sm">Teaching & Baptizing</h4>
              <p className="text-neutral-500 text-xs leading-relaxed mt-0.5">
                Making disciples of all nations and baptizing them in the name of the Father, Son, and Holy Spirit.
              </p>
            </div>

            <div className="py-4">
              <h4 className="font-bold text-neutral-900 text-sm">Humility & Childlike Faith</h4>
              <p className="text-neutral-500 text-xs leading-relaxed mt-0.5">
                "Whoever humbles himself like a child is the greatest in the kingdom of heaven." — Matthew 18:4
              </p>
            </div>
          </div>

          <Link to="/contact">
            <button className="bg-amber-600 hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95">
              Visit Us This Sunday
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Fourth;