import React from 'react';
import { Link } from 'react-router-dom';

function Sbody() {
  return (
    <div className="bg-white">


      {/* ── OUR STORY ── */}
      <section className="py-8 md:py-12 px-6 bg-neutral-50 border-t border-neutral-100">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-600 mb-3 block">Our Story</span>
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight mb-6">
            A Church Planted on the RSU Campus
          </h2>
          <div className="w-16 h-1 bg-amber-500 rounded-full mx-auto mb-8"></div>
          <div className="text-neutral-600 text-sm md:text-base leading-relaxed space-y-5 text-left max-w-3xl mx-auto font-medium">
            <p>
              The Church of Christ at RSU (Rivers State University) Main Campus, Nkpolu, Port Harcourt, is a campus congregation with over <strong className="text-neutral-900">twenty years</strong> of ministry presence on campus. Deeply committed to the New Testament pattern of worship as established by Jesus Christ and carried on by His apostles, the congregation gathers students, young professionals, and believers from across the university community under the authority of scripture alone.
            </p>
            <p>
              The current minister, <strong className="text-neutral-900">Bro. Didia Lucky Ejikeme</strong>, was appointed to serve the campus congregation and has since brought renewed energy, passion for evangelism, and discipleship among young people on campus to the glory of God.
            </p>
            <p>
              The congregation meets at the <strong className="text-neutral-900">Universal Women's Association (UWA) Hall</strong>, opposite the College of Medical Sciences, RSU Main Campus. We are not a new church — we are a restoration of the original church established by Christ in Acts 2, holding firmly to the pattern of worship outlined in the New Testament without addition or subtraction.
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW WE WORSHIP ── */}
      <section className="py-8 md:py-12 px-6 bg-white border-t border-neutral-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-600 mb-3 block">Our Practices</span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
              How We Worship
            </h2>
            <div className="w-16 h-1 bg-amber-500 rounded-full mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "The Lord's Supper",
                desc: "We partake of the Lord's Supper every Sunday in remembrance of the death, burial, and resurrection of our Lord Jesus Christ, as commanded in 1 Corinthians 11:23-26.",
                ref: "1 Cor. 11:23-26",
              },
              {
                title: "A Cappella Singing",
                desc: "We worship God through singing with our hearts and voices alone — no musical instruments — following the New Testament pattern of Ephesians 5:19 and Colossians 3:16.",
                ref: "Eph. 5:19",
              },
              {
                title: "Baptism for Remission",
                desc: "We believe and teach that baptism by immersion is essential for the forgiveness of sins and receiving the gift of the Holy Spirit, as declared in Acts 2:38.",
                ref: "Acts 2:38",
              },
              {
                title: "Prayer",
                desc: "Corporate and individual prayer is central to our worship. We believe prayer connects us to the Father and is a vital part of every service we hold throughout the week.",
                ref: "Phil. 4:6-7",
              },
              {
                title: "Giving",
                desc: "On the first day of the week we give as we have purposed in our hearts — not reluctantly or under compulsion, for God loves a cheerful giver. 2 Corinthians 9:7.",
                ref: "2 Cor. 9:7",
              },
              {
                title: "Preaching the Word",
                desc: "Every service is grounded in the faithful exposition of scripture. We preach Christ crucified and risen, holding fast to the pattern of sound teaching from 2 Timothy 1:13.",
                ref: "2 Tim. 1:13",
              },
            ].map((item, i) => (
              <div key={i} className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <h3 className="font-bold text-neutral-900 text-base mb-2 border-l-4 border-amber-500 pl-3">{item.title}</h3>
                <p className="text-neutral-500 text-xs leading-relaxed mb-3 font-medium">{item.desc}</p>
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">{item.ref}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE BELIEVE ── */}
      <section className="py-8 md:py-12 px-6 bg-neutral-50 border-t border-neutral-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-600 mb-3 block">Core Doctrine</span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
              What We Believe
            </h2>
            <div className="w-16 h-1 bg-amber-500 rounded-full mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "God", body: "We believe in one God who is loving, faithful, and present, revealed as Father, Son, and Holy Spirit." },
              { title: "Jesus Christ", body: "Jesus is the Son of God who lived among us, gave His life for our sins, and rose again so that we may experience new life." },
              { title: "The Bible", body: "The Bible is God's inspired, inerrant Word and serves as our sole foundation for faith, teaching, and daily living." },
              { title: "Salvation", body: "Salvation is a gift of grace, received through faith in Jesus Christ, repentance, confession, and baptism for the remission of sins." },
              { title: "Community", body: "We believe faith is meant to be lived out in community through worship, service, and genuine relationships built in love." },
              { title: "Mission", body: "We are called to love God, love people, and share the true Gospel on campus and beyond to all nations." },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-neutral-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <h3 className="font-bold text-neutral-900 text-lg mb-3 border-l-4 border-amber-500 pl-3">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCRIPTURE HIGHLIGHT ── */}
      <section className="bg-neutral-900 py-10 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-600/5 pointer-events-none"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <p className="font-serif text-amber-500 text-6xl leading-none mb-2 select-none">"</p>
          <p className="font-serif text-xl md:text-2xl lg:text-3xl font-semibold text-white leading-relaxed mb-6">
            And I also say to you that you are Peter, and on this rock I will build My church, and the gates of Hades shall not prevail against it.
          </p>
          <p className="text-amber-400 font-bold text-sm uppercase tracking-widest">— Matthew 16:18</p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-amber-50/50 py-8 md:py-10 px-6 text-center border-t border-b border-amber-100/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-extrabold text-neutral-900 mb-4">
            You're Invited
          </h2>
          <p className="text-sm md:text-base text-neutral-600 max-w-xl mx-auto mb-6 font-medium leading-relaxed">
            No matter where you are in your faith journey, we would love for you to join us. Come worship, fellowship, and grow with us.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              className="bg-amber-600 hover:bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 inline-block hover:-translate-y-0.5"
              to="/contact"
            >
              Visit Us This Week
            </Link>
            <Link
              className="bg-white border-2 border-neutral-300 hover:border-amber-600 hover:text-amber-600 text-neutral-700 text-xs font-bold uppercase tracking-wider px-8 py-3 rounded-full transition-all duration-300 inline-block hover:-translate-y-0.5"
              to="/more"
            >
              Meet Our Members
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Sbody;