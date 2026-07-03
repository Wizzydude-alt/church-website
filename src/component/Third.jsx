import React from 'react';

function Third() {
  return (
    <section className="bg-white py-8 md:py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight text-center mb-8">
          Sing Along
        </h2>
        {/* Responsive Video Container */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-neutral-200/50 bg-neutral-100">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/nXx2DJgUJ50"
            title="Come let us all unite"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Third;
