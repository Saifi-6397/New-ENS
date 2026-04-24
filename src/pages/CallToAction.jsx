import React from 'react';

export default function CallToAction() {
  return (
    <section className="bg-[#111111] border-t border-[#222222] py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Text Section */}
        <div>
          <h2
            className="text-[32px] md:text-[40px] lg:text-[44px] font-bold text-white leading-[1.2]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Have an exciting project?<br />
            Don't hesitate to drop us a line!
          </h2>
        </div>

        {/* Circular Button */}
        <a
          href="#contact"
          className="group w-[90px] h-[90px] md:w-[110px] md:h-[110px] rounded-full border border-white/80 flex items-center justify-center transition-all duration-300 hover:bg-white shrink-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 md:w-10 md:h-10 text-white transition-colors duration-300 group-hover:text-[#E8850C]"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>
    </section>
  );
}
