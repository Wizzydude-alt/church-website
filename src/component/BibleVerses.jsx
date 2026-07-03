import React, { useState, useEffect } from 'react';

const verses = [
  {
    text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    ref: "John 3:16",
  },
  {
    text: "Jesus said to him, 'I am the way, and the truth, and the life. No one comes to the Father except through me.'",
    ref: "John 14:6",
  },
  {
    text: "For it is by grace you have been saved, through faith — and this is not from yourselves, it is the gift of God.",
    ref: "Ephesians 2:8",
  },
  {
    text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It always protects, always trusts, always hopes, always perseveres.",
    ref: "1 Corinthians 13:4, 7",
  },
  {
    text: "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.",
    ref: "Romans 5:8",
  },
  {
    text: "I can do all this through him who gives me strength.",
    ref: "Philippians 4:13",
  },
  {
    text: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul.",
    ref: "Psalm 23:1-3",
  },
  {
    text: "Neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.",
    ref: "Romans 8:38-39",
  },
  {
    text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
    ref: "1 John 1:9",
  },
  {
    text: "Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart.",
    ref: "Matthew 11:28-29",
  },
  {
    text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    ref: "Jeremiah 29:11",
  },
  {
    text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    ref: "Proverbs 3:5-6",
  },
  {
    text: "The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.",
    ref: "Zephaniah 3:17",
  },
  {
    text: "We love because he first loved us.",
    ref: "1 John 4:19",
  },
  {
    text: "Jesus Christ is the same yesterday and today and forever.",
    ref: "Hebrews 13:8",
  },
  {
    text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
    ref: "Romans 8:28",
  },
  {
    text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
    ref: "Philippians 4:6-7",
  },
  {
    text: "For God did not send his Son into the world to condemn the world, but to save the world through him.",
    ref: "John 3:17",
  },
  {
    text: "Whoever believes and is baptized will be saved, but whoever does not believe will be condemned.",
    ref: "Mark 16:16",
  },
  {
    text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    ref: "Joshua 1:9",
  },
];

function BibleVerses() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = (index) => {
    if (animating || index === active) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(index);
      setAnimating(false);
    }, 250);
  };

  const prev = () => goTo((active - 1 + verses.length) % verses.length);
  const next = () => goTo((active + 1) % verses.length);

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % verses.length);
        setAnimating(false);
      }, 250);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const verse = verses[active];

  return (
    <section className="bg-neutral-900 py-10 md:py-14 px-6 relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center">

        {/* Verse Card */}
        <div
          className={`w-full rounded-3xl p-8 md:p-12 transition-all duration-250 ${
            animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
          } bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl text-center`}
        >
          {/* Opening Quote Mark */}
          <p className="font-serif text-amber-500 text-6xl leading-none mb-2 select-none">"</p>

          {/* Verse Text */}
          <p className="font-serif text-xl md:text-2xl lg:text-3xl font-semibold text-white leading-relaxed tracking-tight mb-6">
            {verse.text}
          </p>

          {/* Reference */}
          <p className="text-amber-400 font-bold text-sm md:text-base uppercase tracking-widest mt-4">
            — {verse.ref}
          </p>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-6 mt-10">
          {/* Prev Button */}
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-amber-600 hover:border-amber-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Previous verse"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-xs">
            {verses.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? "bg-amber-500 w-6 h-2"
                    : "bg-white/20 hover:bg-white/40 w-2 h-2"
                }`}
                aria-label={`Go to verse ${i + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={next}
            className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-amber-600 hover:border-amber-600 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Next verse"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Verse Counter */}
        <p className="text-white/30 text-xs font-bold tracking-widest uppercase mt-4">
          {active + 1} / {verses.length}
        </p>

      </div>
    </section>
  );
}

export default BibleVerses;
