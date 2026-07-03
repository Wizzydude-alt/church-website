import React from 'react';
import { Link } from 'react-router-dom';

function Seventh(props) {
  return (
    <section className="bg-white py-8 md:py-12 px-6 border-t border-neutral-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight text-center mb-4">
          Leadership & Ministers
        </h2>
        <p className="text-center text-neutral-500 text-sm md:text-base max-w-xl mx-auto mb-12">
          Dedicated Christians serving the campus congregation and spreading the gospel of Jesus Christ.
        </p>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Card 1 */}
          <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200/60 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center">
            <img
              className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-md mb-4 transform hover:scale-105 transition-transform duration-500"
              src={props.img1}
              alt="Bro. Lucky Didia"
            />
            <h3 className="font-bold text-neutral-900 text-lg">Bro. Lucky Didia</h3>
            <p className="text-xs uppercase font-bold tracking-wider text-amber-600 mt-1">The Minister</p>
          </div>

          {/* Card 2 */}
          <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200/60 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center">
            <img
              className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-md mb-4 transform hover:scale-105 transition-transform duration-500"
              src={props.img4}
              alt="Bro. Evans Alonye"
            />
            <h3 className="font-bold text-neutral-900 text-lg">Bro. Evans Alonye</h3>
            <p className="text-xs uppercase font-bold tracking-wider text-amber-600 mt-1">Leader / Worker</p>
          </div>

          {/* Card 3 */}
          <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200/60 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center">
            <img
              className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-md mb-4 transform hover:scale-105 transition-transform duration-500"
              src={props.img3}
              alt="Bro. Dabiri Tubotamuno"
            />
            <h3 className="font-bold text-neutral-900 text-lg">Bro. Dabiri Tubotamuno</h3>
            <p className="text-xs uppercase font-bold tracking-wider text-amber-600 mt-1">Leader / Worker</p>
          </div>

          {/* Card 4 */}
          <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200/60 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center">
            <img
              className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-md mb-4 transform hover:scale-105 transition-transform duration-500"
              src={props.img2}
              alt="Bro. Ernest Ozemelah"
            />
            <h3 className="font-bold text-neutral-900 text-lg">Bro. Ernest Ozemelah</h3>
            <p className="text-xs uppercase font-bold tracking-wider text-amber-600 mt-1">RSU Minister (1999-2022)</p>
          </div>
        </div>

        {/* Read More Section */}
        <div className="flex justify-center">
          <Link
            className="bg-neutral-900 hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            to="/more"
          >
            See All Members & Workers
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Seventh;