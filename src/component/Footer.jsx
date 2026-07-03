import React from 'react';
import { Link } from 'react-router-dom';
import CocLogo from '../assets/coc-logo.svg';

function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400">
      {/* Top Footer Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {/* Column 1: Church Intro & Info with COC Logo */}
        <div className="flex flex-col space-y-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src={CocLogo}
              alt="Church of Christ RSU Logo"
              className="w-10 h-10 rounded-full shadow-md object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="font-serif text-sm font-extrabold tracking-tight text-white leading-none">
                CAMPUS CHURCH
              </span>
              <span className="font-serif text-[10px] font-bold tracking-tight text-white leading-none mt-0.5">
                OF CHRIST
              </span>
              <span className="text-[8px] font-bold tracking-[0.15em] text-amber-500 uppercase mt-0.5 leading-none">
                RSU, Port Harcourt
              </span>
            </div>
          </Link>
          <p className="text-sm leading-relaxed font-medium">
            We are the campus Church of Christ that meets at UST, teaching the New Testament doctrine of Jesus and His time here on earth, representing the Church of Christ worldwide.
          </p>
          <div className="pt-2 space-y-2 text-xs">
            <p>
              <strong className="text-white block uppercase font-bold tracking-wide">Address:</strong>
              Universal Women's Association, opposite College of Medical Sciences, RSU, Port Harcourt, Nigeria.
            </p>
            <p>
              <strong className="text-white block uppercase font-bold tracking-wide">Contact:</strong>
              +234 706 861 7101 <br />
              rsucampuschurchofchrist@gmail.com
            </p>
          </div>
        </div>

        {/* Column 2: Navigation & Text-only Social Links */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-amber-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-500 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/more" className="hover:text-amber-500 transition-colors">
                  Our Members
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-2">
              Follow Us
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  className="hover:text-amber-500 transition-colors"
                  href="https://www.facebook.com/share/p/1DtgVkqx6i/?mibextid=qi2Omg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              <li>
                <span className="hover:text-amber-500 transition-colors cursor-pointer">
                  Instagram
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 3: Review / Message Submission */}
        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-2">
            Leave a Review
          </h4>
          <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
            Have a question or feedback? Submit a quick message to our team below.
          </p>
          <form className="flex flex-col gap-2 max-w-xs" onSubmit={(e) => { e.preventDefault(); window.location.reload(); }}>
            <input
              className="bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
              type="text"
              placeholder="Enter your message here..."
              required
            />
            <button
              type="submit"
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Submit
            </button>
          </form>
          <p className="thanks text-xs italic text-neutral-500 mt-4">Thank ya ;)</p>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="bg-neutral-950 text-neutral-500 text-xs py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} COC RSU. All rights reserved.</p>
          <p>
            Designed by{' '}
            <a
              href="https://portfolio-zeta-rosy-92.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:underline hover:text-amber-400 transition-colors"
            >
              W!SDOM
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
