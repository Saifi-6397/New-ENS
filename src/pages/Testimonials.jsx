import React from 'react';
import image1 from '../assets/image1.png';
import image2 from '../assets/image2.png';
import image3 from '../assets/image3.png';
import image4 from '../assets/image4.png';
import image5 from '../assets/image5.png';

const reviews = [
  {
    name: "Ryan Murphy",
    role: "Client",
    text: "Amazing!! I definitely could not have done this on my own. I love my new Shopify store! Love the way ENS has handle the site and presented excellent result.",
    color: "#f59e0b",
    url: image2,
  },
  {
    name: "Michael Doe",
    role: "Client",
    text: "ENS is a real shopify expert! Great communication, very knowable about shopify, very friendly and patient. I had many expert for shopify task but very few developer doing a great job like ENS. I will work with him on a long term.",
    color: "#7c3aed",
    url: image1,
  },
  {
    name: "Michel Huyghues Beaufond",
    role: "Client",
    text: "Very Happy! If you have a dream they will put everything in place to help you achieve it. Team that can be trusted 100%!",
    color: "#10b981",
    url: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Robert Smith",
    role: "Client",
    text: "Hi! I just want to thank you, your team, ENS Enterprises for your amazing job, for your support, for your help. So thank you so much for helping me build my idea and make it an actual thing. Thank you.",
    color: "#ef4444",
    url: image3,
  },
  {
    name: "Mohanakrishnan",
    role: "Client",
    text: "The ENS team is very efficient and professional. I am very pleased with their services and happy with the engagement. They have been supporting us with the development and maintenance of the ticketing system that we use for our travel portal.",
    rating: 5,
    color: "#f59e0b",
    url: image4,
  },
  {
    name: "Anthony Daverese",
    role: "Client",
    text: "As allways very reliable, fast, accurate and easy to work with. Good communication and understanding! Thanks a lot!",
    color: "#f97316",
     url: image5,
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

/* ── Avatar component with fallback ── */
const Avatar = ({ name, src, color }) => {
  console.log(src)
  const [error, setError] = React.useState(false);
  const initial = name.charAt(0).toUpperCase();

  if (!src || error) {
    return (
      <div 
        className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-lg"
        style={{ backgroundColor: color || '#333' }}
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setError(true)}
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
        <Avatar name={review.name} src={review.url} color={review.color} />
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
