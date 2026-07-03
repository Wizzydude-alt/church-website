import React from 'react';

function Sixth(props) {
  return (
    <section className="bg-neutral-50 py-8 md:py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
        {/* Left Column - Image */}
        <div className="w-full md:w-1/3 flex flex-col items-center">
          <img
            className="w-64 h-80 md:w-72 md:h-96 object-cover rounded-2xl shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500"
            src={props.img1}
            alt="Minister Lucky Ejikeme"
          />
          <div className="text-center mt-4">
            <h4 className="font-serif text-lg font-bold text-neutral-900">Mr. Didia Lucky Ejikeme</h4>
            <p className="text-xs uppercase font-bold tracking-wider text-amber-600">Active Minister</p>
          </div>
        </div>

        {/* Right Column - Biography */}
        <div className="w-full md:w-2/3 flex flex-col items-start">
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight mb-2">
            About the Minister
          </h2>
          <div className="w-20 h-1 bg-amber-500 rounded-full mb-6"></div>

          <div className="text-neutral-600 text-sm md:text-base leading-relaxed space-y-4 font-medium">
            <p>
              Our Minister, <strong className="text-neutral-900 font-bold">Mr. Didia Lucky Ejikeme</strong>, is a native of Omuokunya – Omuordu, Ubima in Ikwerre L.G.A, Rivers State, Nigeria. Born on July 9, 1990, to Bro. God'spower Onyemachi Amadi and Sis. Elizabeth Didia, he is the second child and son in a family of nine children. He was blessed and named at the Church of Christ, Ubima, where his parents and grandparents worshipped, and was later baptized at the age of 17 at the Church of Christ, Igwuruta, Kiga, Rivers State.
            </p>
            <p>
              Bro. Lucky has been an active, devoted member of the church, serving on various committees including Evangelism, Project/Building, Finance, Budget Appropriation, Visitation, Deacon/Bishop Appointment, and Lectureship/Workshop. Alongside his spiritual leadership, he has held key secular positions; during his secondary school years, he served as Sanitary/Health prefect and helped establish the school Health Bay, and during his first degree, he served as SCSN Departmental President and National Electoral Chairman of the Student Chemical Society of Nigeria.
            </p>
            <p>
              To pursue his calling and deepen his scriptural knowledge, he enrolled in bear Valley Bible Institute, USA (Port Harcourt Center) in 2019, graduating in 2023 with a Diploma in Biblical Studies and Preaching. He is currently pursuing a B.A. in Biblical Studies with Sunset School of Biblical Studies, Texas, USA (Port Harcourt Center), which he expects to complete by August 2026.
            </p>
            <p>
              Prior to his appointment as the minister of the Church of Christ, UST (Main Campus), Nkpolu P.H.C. on March 1, 2024, Bro. Ejikeme worshipped with the congregation at Mile 3 Diobu, Port Harcourt. Since his emergence, the campus church has experienced profound spiritual transformation and numerical growth in all ramifications to the glory of God.
            </p>
            <p>
              Outside the ministry, Bro. Lucky is a chemistry lecturer at the Ignatius Ajuru University of Education, Port Harcourt, and has taught in several other academic institutions. In summary, our minister is an ardent lover of Christ who strongly believes that all is vanity except salvation from God through His begotten Son. He affirms that there are no limitations with God when we place our trust in Him and strive towards perfection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sixth;