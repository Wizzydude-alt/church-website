import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

function TPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />

      {/* Hero Banner */}
      <section className="bg-neutral-900 pt-36 md:pt-40 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-600/5 pointer-events-none"></div>
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-amber-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
            We'd Love to <span className="text-amber-500">Hear From You</span>
          </h1>
          <p className="text-neutral-400 text-base md:text-lg leading-relaxed font-medium max-w-2xl mx-auto">
            Whether you have a question, a prayer request, or simply want to know more about us — our church family is ready to walk alongside you. Everyone is welcome.
          </p>
        </div>
      </section>

      <main className="px-6 pb-16 -mt-8 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-10">

          {/* Contact Info Cards */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-neutral-200/60 shadow-md flex flex-col items-start gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div>
                <h3 className="font-bold text-neutral-900 text-xs uppercase tracking-wider mb-1">Address</h3>
                <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                  UWA, opposite College of Medical Sciences, RSU Main Campus, Port Harcourt, Nigeria.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-neutral-200/60 shadow-md flex flex-col items-start gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div>
                <h3 className="font-bold text-neutral-900 text-xs uppercase tracking-wider mb-1">Call Us</h3>
                <a href="tel:+2347068617101" className="text-sm text-amber-600 hover:underline font-bold block">
                  +234 706 861 7101
                </a>
                <p className="text-[10px] text-neutral-400 font-medium mt-1">Mon – Sat, 8 AM – 8 PM</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-neutral-200/60 shadow-md flex flex-col items-start gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div>
                <h3 className="font-bold text-neutral-900 text-xs uppercase tracking-wider mb-1">Email Us</h3>
                <a href="mailto:rsucampuschurchofchrist@gmail.com" className="text-xs text-amber-600 hover:underline font-bold break-all leading-relaxed">
                  rsucampuschurchofchrist@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-emerald-100/60 shadow-md flex flex-col items-start gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div>
                <h3 className="font-bold text-neutral-900 text-xs uppercase tracking-wider mb-1">WhatsApp Group</h3>
                <p className="text-[10px] text-neutral-400 font-medium mb-2">Join our community group</p>
                <a
                  href="https://chat.whatsapp.com/Eto4V5l72XAqZ5Vp9P8QC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-white bg-emerald-500 hover:bg-emerald-600 font-bold uppercase tracking-wider px-4 py-1.5 rounded-full transition-all duration-200"
                >
                  Join Now
                </a>
              </div>
            </div>
          </div>

          {/* Form + Service Times side by side */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Contact Form — takes 2/3 */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-neutral-200/60 shadow-xl p-8 md:p-10">
              <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-neutral-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-neutral-500 text-sm font-medium mb-8">
                We typically respond within 24 hours. May God bless you as you reach out.
              </p>
              <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium"
                      required
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Prayer Request, General Inquiry..."
                    className="bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Your Message</label>
                  <textarea
                    rows="5"
                    placeholder="Share your thoughts, questions, or prayer requests..."
                    className="bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium resize-none"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-neutral-900 text-white font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all self-start mt-2"
                >
                  Send Message →
                </button>
              </form>
            </div>

            {/* Service Times sidebar — takes 1/3 */}
            <div className="flex flex-col gap-5">
              {/* Service Times */}
              <div className="bg-neutral-900 rounded-3xl p-7 shadow-xl text-white flex flex-col gap-5">
                <h3 className="font-serif text-lg font-extrabold text-white">Service Times</h3>
                <div className="space-y-0 divide-y divide-white/10">
                  <div className="py-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">Tuesday</p>
                    <p className="text-sm font-semibold text-white">Online Worship</p>
                    <p className="text-xs text-neutral-400 font-medium mt-0.5">6:30 AM – 7:00 AM</p>
                  </div>
                  <div className="py-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">Thursday</p>
                    <p className="text-sm font-semibold text-white">Bible Study</p>
                    <p className="text-xs text-neutral-400 font-medium mt-0.5">6:00 PM – 7:00 PM</p>
                  </div>
                  <div className="py-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">Sunday</p>
                    <p className="text-sm font-semibold text-white">Lord's Day Worship</p>
                    <p className="text-xs text-neutral-400 font-medium mt-0.5">9:00 AM – 12:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Quick Message of Encouragement */}
              <div className="bg-amber-600 rounded-3xl p-7 shadow-xl text-white">
                <p className="font-serif text-3xl leading-none mb-3 select-none">"</p>
                <p className="text-sm font-semibold leading-relaxed italic">
                  Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-100 mt-4">— Matthew 7:7</p>
              </div>
            </div>

          </div>

          {/* Map */}
          <div className="w-full flex flex-col gap-5">
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-neutral-900 text-center">
              Find Us Here
            </h2>
            <div className="w-full aspect-[4/3] sm:aspect-[16/7] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-neutral-100">
              <iframe
                title="Directions to RSU Church of Christ"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.847484901681!2d6.978584574831135!3d4.796219695179198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069ceea175c312f%3A0xf9cd7aa239d5780d!2sCollege%20of%20Medical%20Sciences%2C%20Rivers%20State%20University!5e0!3m2!1sen!2sng!4v1770939331718!5m2!1sen!2sng"
                className="w-full h-full border-none"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default TPage;