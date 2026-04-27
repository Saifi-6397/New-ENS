import React from 'react';
import img15 from '../assets/image 15.png';
import img16 from '../assets/image 16.png';
import img17 from '../assets/image 17.png';
import img18 from '../assets/image 18.png';
import img19 from '../assets/image 19.png';

export default function Footer() {
  const quickLinks = [
    "About us",
    "Contact us",
    "ONDC",
    "Google Cloud",
    "Product Pricing",
    "Shopify Plus Partner",
    "Shopify Development Services",
    "Partner With Us",
    "Careers",
    "Refund/Cancellation Policy",
    "Terms & Conditions"
  ];

  return (
    <footer className="bg-black text-[#a1a1aa] py-16 px-6 md:px-12 lg:px-20 border-t border-[#1a1a1a]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#222222]">
        
        {/* ── Left Column ── */}
        <div className="md:pr-12 flex flex-col gap-6">
          {/* Logo */}
          <div className="flex items-start">
            <img src={img15} alt="ENS Logo" className="h-[80px] w-auto object-contain" />
          </div>
          
          <p className="text-sm leading-[1.6] font-light" style={{ fontFamily: "'Inter', sans-serif" }}>
            We have established a reputation for consistently delivering mission critical, technically challenging projects under tight time
          </p>

          {/* Certifications */}
          <div className="flex items-center gap-4 mt-2">
            <img src={img16} alt="Certification 1" className="h-12 w-auto object-contain" />
            <img src={img17} alt="Certification 2" className="h-12 w-auto object-contain" />
            <img src={img18} alt="Certification 3" className="h-12 w-auto object-contain" />
          </div>

          <div className="mt-2">
            <img src={img19} alt="Startup India" className="h-10 w-auto object-contain" />
          </div>
        </div>

        {/* ── Middle Column ── */}
        <div className="md:px-12 pt-10 md:pt-0">
          <h3 className="text-white font-semibold text-[16px] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a href="#" className="hover:text-white transition-colors text-lg font-light" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right Column ── */}
        <div className="md:pl-12 pt-10 md:pt-0">
          <h3 className="text-white font-semibold text-[16px] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
            Contact Us
          </h3>
          
          <div className="flex flex-col gap-3 text-lg">
            <div>
              <p className="text-[#a1a1aa]  mb-2 font-light" style={{ fontFamily: "'Inter', sans-serif" }}>India</p>
              <p className="text-[#a1a1aa]  font-light leading-[1.6]" style={{ fontFamily: "'Inter', sans-serif" }}>
                B-16, B Block, Sector 63, Noida,<br />
                Uttar Pradesh 201307
              </p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-[#a1a1aa]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              <a href="mailto:info@ens.enterprises" className="hover:text-white transition-colors text-lg font-light" style={{ fontFamily: "'Inter', sans-serif" }}>
                info@ens.enterprises
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-[#a1a1aa] mt-0.5 shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.733.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <div className="flex flex-col gap-1">
                <a href="tel:+919971960940" className="hover:text-white transition-colors text-lg font-light" style={{ fontFamily: "'Inter', sans-serif" }}>+91 9971960940   +91 8860775669</a>
                {/* <a href="tel:+918860775669" className="hover:text-white transition-colors text-[14.5px] font-light" style={{ fontFamily: "'Inter', sans-serif" }}></a> */}
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 mt-2">
              <a href="#" className="w-6 h-6 bg-white rounded-sm flex items-center justify-center hover:opacity-80 transition-opacity">
                {/* Facebook */}
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className="w-6 h-6 bg-white rounded-sm flex items-center justify-center hover:opacity-80 transition-opacity">
                {/* LinkedIn */}
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
              </a>
              <a href="#" className="w-6 h-6 bg-white rounded-sm flex items-center justify-center hover:opacity-80 transition-opacity">
                {/* Instagram */}
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="w-6 h-6 bg-white rounded-sm flex items-center justify-center hover:opacity-80 transition-opacity">
                {/* X (Twitter) */}
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* ── Bottom Copyright ── */}
      <div className="mt-8 pt-8 border-t border-gray-700 text-center">
        <p className="text-[14px] font-light tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
          www.ens.enterprises ©2026. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
