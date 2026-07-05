import React from 'react';
import Header from './Header';

function More(props) {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      <Header />                     
      
      <main className="pt-28 md:pt-32 pb-12 md:pb-20 px-6 flex-grow">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight mb-3">
              Our Church Members & Workers
            </h2>
            <p className="text-sm md:text-base text-neutral-500 font-medium max-w-xl mx-auto">
              Brothers and sisters united in fellowship, growing in faith, and serving one another in love.
            </p>
            <div className="w-16 h-1 bg-amber-500 rounded-full mx-auto mt-4"></div>
          </div>

          {/* Members Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 w-full mb-12">
            {/* Bro. Lucky Didia */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img1} alt="Bro. Lucky Didia" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Lucky Didia</p>
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-wider mt-1">The Minister</p>
              </div>
            </div>

            {/* Bro. Ernest Ozemelah */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img2} alt="Bro. Ernest Ozemelah" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Ernest Ozemelah</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Past Minister</p>
              </div>
            </div>

            {/* Bro. Dabiri Tubotamuno */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img3} alt="Bro. Dabiri Tubotamuno" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Dabiri Tubotamuno</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro. Evans Alonye */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img4} alt="Bro. Evans Alonye" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Evans Alonye</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro. Emmanuel Onyemachi */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img5} alt="Bro. Emmanuel Onyemachi" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Emmanuel Onyemachi</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro. Israel Onyeike */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img6} alt="Bro. Israel Onyeike" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Israel Onyeike</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis Onyinye Ogaba */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img7} alt="Sis Onyinye Ogaba" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis Onyinye Ogaba</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis Elmonda Attah */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img8} alt="Sis Elmonda Attah" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis Elmonda Attah</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis. Dabiri Happiness */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img9} alt="Sis. Dabiri Happiness" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis. Dabiri Happiness</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro. Gerald Joseph */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img10} alt="Bro. Gerald Joseph" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Gerald Joseph</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis. Dabiri Excel */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img11} alt="Sis. Dabiri Excel" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis. Dabiri Excel</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro Wisdom Emmanuel */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img12} alt="Bro Wisdom Emmanuel" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro Wisdom Emmanuel</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro Golden David */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img14} alt="Bro Golden David" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro Golden David</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis. Crystal Dabiri */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img21} alt="Sis. Crystal Dabiri" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis. Crystal Dabiri</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro. Godswill Alonye */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img13} alt="Bro. Godswill Alonye" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Godswill Alonye</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis Awoala Enoch */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img15} alt="Sis Awoala Enoch" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis Awoala Enoch</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis. Wealth Kehinde */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img16} alt="Sis. Wealth Kehinde" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis. Wealth Kehinde</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis Inemesit Chris */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img17} alt="Sis Inemesit Chris" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis Inemesit Chris</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro. Christian Fortune */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img18} alt="Bro. Christian Fortune" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Christian Fortune</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro Lydia Friday */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img19} alt="Bro Lydia Friday" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro Lydia Friday</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Bro. Godwin Dabiri */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img20} alt="Bro. Godwin Dabiri" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Bro. Godwin Dabiri</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis. Tamuno Dabiri */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img22} alt="Sis. Tamuno Dabiri" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis. Tamuno Dabiri</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Joel Ogaba */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img23} alt="Joel Ogaba" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Joel Ogaba</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>

            {/* Sis Deborah */}
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <img className="w-24 h-24 object-cover rounded-full border-2 border-amber-500/20 shadow-sm mb-3 transform hover:scale-105 transition-transform duration-500" src={props.img24} alt="Sis Deborah" />
              <div className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                <p>Sis Deborah</p>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Member</p>
              </div>
            </div>
          </div>

          <div className="text-center border-t border-neutral-200 pt-8 w-full">
            <p className="text-lg sm:text-xl font-bold text-amber-600">And many more ...</p> 
          </div>
        </div>
      </main>

      <div className="bg-neutral-950 text-neutral-500 text-xs py-6 text-center border-t border-neutral-900">
        <p>© {new Date().getFullYear()} COC RSU. All rights reserved.</p>
      </div>
    </div>
  );
}

export default More;