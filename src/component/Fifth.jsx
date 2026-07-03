import React from 'react';

function Fifth() {
  return (
    <section className="bg-white py-8 md:py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight text-center mb-12">
          Weekly Activities
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Tuesday Card */}
          <div className="bg-neutral-50 rounded-2xl p-8 border border-neutral-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                Online worship
              </span>
              <h3 className="font-serif text-2xl font-extrabold text-neutral-900 mt-4 mb-3">
                Tuesday
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                From 6:30 AM - 7:00 AM we worship God with our devices at the convenience of our homes. We join in a group voice call on WhatsApp where we briefly sing, hear the Word of God, and pray before we start our day.
              </p>
            </div>
            <div className="mt-6 text-xs text-neutral-400 font-semibold">
              Time: 6:30 AM – 7:00 AM
            </div>
          </div>

          {/* Thursday Card */}
          <div className="bg-neutral-50 rounded-2xl p-8 border border-neutral-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                Bible Study & Fellowship
              </span>
              <h3 className="font-serif text-2xl font-extrabold text-neutral-900 mt-4 mb-3">
                Thursday
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                From 6:00 PM - 7:00 PM we come together at the church premises to study the Bible and pray. We also conduct home/hostel visitations on the last Thursday of the month to pray for and support our brethren and their friends.
              </p>
            </div>
            <div className="mt-6 text-xs text-neutral-400 font-semibold">
              Time: 6:00 PM – 7:00 PM
            </div>
          </div>

          {/* Sunday Card */}
          <div className="bg-neutral-50 rounded-2xl p-8 border border-neutral-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                Lord's Day Service
              </span>
              <h3 className="font-serif text-2xl font-extrabold text-neutral-900 mt-4 mb-3">
                Sunday
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                From 9:00 AM - 12:00 PM we gather for Sunday Worship in spirit and truth. Our service includes Bible teaching, sermons, songs of praise, corporate prayers, giving, communion, and evangelism sessions.
              </p>
            </div>
            <div className="mt-6 text-xs text-neutral-400 font-semibold">
              Time: 9:00 AM – 12:00 PM
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Fifth;