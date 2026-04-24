import React from 'react';

const reviews = [
  {
    name: "Rahul Mehta",
    role: "Business Owner",
    text: "ENS Enterprises is a highly professional and reliable company. Their team is dedicated, responsive, and focused on delivering top-quality results. From planning to execution, everything was handled smoothly. I would definitely recommend ENS Enterprises to anyone looking for trusted and efficient services.",
    company: "Snapdeal",
    color: "#A21931",
  },
  {
    name: "Priya Verma",
    role: "Brand Manager",
    text: "ENS Enterprises is a highly professional and reliable company. Their team is dedicated, responsive, and focused on delivering top-quality results. From planning to execution, everything was handled smoothly. I would definitely recommend ENS Enterprises to anyone looking for trusted and efficient services.",
    company: "NIVEA",
    color: "#0032a0",
  },
  {
    name: "Vikram Singh",
    role: "Retail Partner",
    text: "ENS Enterprises is a highly professional and reliable company. Their team is dedicated, responsive, and focused on delivering top-quality results. From planning to execution, everything was handled smoothly. I would definitely recommend ENS Enterprises to anyone looking for trusted and efficient services.",
    company: "Bata",
    color: "#e21836",
  },
  {
    name: "Ananya Sharma",
    role: "Marketing Head",
    text: "The team at ENS Enterprises brought our marketing campaigns to life with their creative and data-driven approach. Their AI-powered tools helped us reach the right audience at the right time. Outstanding work and highly recommended.",
    company: "Myntra",
    color: "#ff3f6c",
  },
  {
    name: "Arjun Kapoor",
    role: "CTO",
    text: "ENS delivered a robust cloud infrastructure that perfectly aligned with our technical requirements. Their team demonstrated deep expertise in modern technologies and provided excellent post-deployment support. A truly reliable partner.",
    company: "Flipkart",
    color: "#2874f0",
  },
  {
    name: "Neha Gupta",
    role: "Operations Director",
    text: "From initial consultation to final delivery, ENS Enterprises maintained the highest standards of professionalism. Their ONDC integration streamlined our operations and boosted efficiency across all channels. Exceptional service quality.",
    company: "Amazon",
    color: "#ff9900",
  },
];

/* ── Star icon ── */
const Stars = () => (
  <div className="flex gap-1.5 mb-6">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-[18px] h-[18px] text-[#FF9529]" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
      </svg>
    ))}
  </div>
);

/* ── Avatar placeholder ── */
const Avatar = ({ name, index }) => {
  const images = [
    "https://randomuser.me/api/portraits/men/32.jpg",
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/46.jpg",
    "https://randomuser.me/api/portraits/women/68.jpg",
    "https://randomuser.me/api/portraits/men/75.jpg",
    "https://randomuser.me/api/portraits/women/90.jpg"
  ];
  return (
    <img
      src={images[index % images.length]}
      alt={name}
      className="w-11 h-11 rounded-full object-cover shrink-0"
    />
  );
};

/* ── Company logo text ── */
const CompanyLogo = ({ company, color }) => {
  // Snapdeal style
  if (company === "Snapdeal") {
    return (
      <div className="bg-[#b31b2e] text-white px-2.5 py-1 rounded flex items-center gap-1.5 font-medium text-sm tracking-wide">
        <svg className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 13l-10-5v9l10 5 10-5v-9l-10 5z" /></svg>
        snapdeal
      </div>
    )
  }
  // NIVEA style
  if (company === "NIVEA") {
    return <span className="text-[#133385] font-black text-[22px] tracking-tight uppercase" style={{ fontFamily: "Arial, sans-serif" }}>NIVEA</span>
  }
  // Bata style
  if (company === "Bata") {
    return <span className="text-[#d81921] font-bold text-[24px] italic tracking-tighter" style={{ fontFamily: "Arial, sans-serif" }}>Bata</span>
  }
  return (
    <span
      className="text-[20px] font-extrabold italic tracking-tight"
      style={{ color, fontFamily: "'Inter', sans-serif" }}
    >
      {company}
    </span>
  );
};

/* ── Single review card ── */
const ReviewCard = ({ review, index }) => (
  <div className="w-[400px] shrink-0 mx-3 flex flex-col gap-4 cursor-pointer">
    {/* Card body */}
    <div className="bg-[#080808] border border-[#1e1e1e] rounded-[20px] p-8 min-h-[290px] flex flex-col shadow-sm">
      <Stars />
      <p
        className="text-[#a1a1aa] text-[15.5px] leading-relaxed flex-1 font-light"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {review.text}
      </p>
    </div>

    {/* Author row */}
    <div className="bg-[#080808] border border-[#1e1e1e] rounded-[18px] p-4 px-5 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3.5">
        <Avatar name={review.name} index={index} />
        <div>
          <h4
            className="text-white font-semibold text-[15px] mb-0.5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {review.name}
          </h4>
          <p
            className="text-[#71717a] text-[13px]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {review.role}
          </p>
        </div>
      </div>
      <CompanyLogo company={review.company} color={review.color} />
    </div>
  </div>
);

/* ══════════════════════════════════════
   TESTIMONIALS — Infinite Scroll
   ══════════════════════════════════════ */
export default function Testimonials() {
  return (
    <section className="bg-[#111111] text-white py-24 overflow-hidden relative">
      {/* Heading */}
      <h2 className="text-center mb-16">
        <span
          className="text-[40px] md:text-[48px] lg:text-[54px] font-bold tracking-tight text-white"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Our Clients Say About Us!
        </span>
      </h2>

      {/* Scrolling track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#111111] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#111111] to-transparent z-10 pointer-events-none" />

        {/* Marquee */}
        <div className="flex w-max marquee-track">
          {/* Render reviews twice for seamless loop */}
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={i} review={review} index={i % reviews.length} />
          ))}
        </div>
      </div>

      {/* Keyframe animation */}
      <style>{`
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: scrollMarquee 40s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
