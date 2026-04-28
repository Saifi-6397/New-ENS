import { useState } from 'react';
import './Brand.css';
import blackberry from '../assets/blackbery.png';
import snapdeal from '../assets/snapdeal.png';
import optimum from '../assets/on.png';
import bata from '../assets/bata.png';
import nevia from '../assets/nevia.png';
import paytm from '../assets/paytm.png';
import cureveda from '../assets/cureveda.png';
import vlcc from '../assets/vlcc.png';
import redtape from '../assets/redtape.png';
import vi from '../assets/vi.png';
import ample from '../assets/ample.png';
import babyforest from '../assets/baby forest.png';
import bagrry from '../assets/bagrry.png';
import britania from '../assets/britania.png';
import colgate from '../assets/colgate.png';
import traya from '../assets/Traya.png';
import goodbug from '../assets/Good Bug.png';
import govt from '../assets/govt.png';
import hul from '../assets/HUL.png';
import tupperware from '../assets/Tupperware.png';
import yoho from '../assets/yoho.png';
import aitrillion from '../assets/Ai Trillion.png';
import ansCommerce from '../assets/anscommerce.png';
import appMarker from '../assets/appmaker.png';
import googlePartner from '../assets/Goggle Partner.png';
import gokwik from '../assets/gokwik.png';
import growave from '../assets/Growave.png';
import gupshup from '../assets/gupShup.png';
import hubspot from '../assets/hubspot.png';
import intrakt from '../assets/interakt.png';
import inviteReferrals from '../assets/invitereferal.png';
import limeChat from '../assets/LimeChat.png';
import payoneer from '../assets/Payoneer.png';
import pushOwl from '../assets/Pushowl.png';
import razorpay from '../assets/Razorpay.png';
import shipRocket from '../assets/Shiprocket.png';
import shipTurtle from '../assets/Shipturtle.png';
import uniCommerce from '../assets/Unicommerce.png';
import wati from '../assets/Wati.png';
// import wizzy from '../assets/Wizzy.png';


const Brand = () => {
  const [activeTab, setActiveTab] = useState('brands');

  // Data for logos
  const partnerBrandsRow1 = [
    { name: 'Blackberry', icon: blackberry },
    { name: 'Snapdeal', icon: snapdeal },
    { name: 'Optimum Nutrition', icon: optimum },
    { name: 'Bata', icon: bata },
    { name: 'NIVEA', icon: nevia },
    { name: 'Paytm', icon: paytm },
    { name: 'Ample', icon: ample },
    { name: 'Baby Forest', icon: babyforest },
    { name: 'Bagrry', icon: bagrry },
    { name: 'Britania', icon: britania },
  ];

  const partnerBrandsRow2 = [
    { name: 'REDTAPE', icon: redtape },
    { name: 'VI', icon: vi },
    { name: 'CUREVEDA', icon: cureveda },
    { name: 'VLCC', icon: vlcc },
    { name: 'Traya', icon: traya },
    { name: 'Good Bug', icon: goodbug },
    { name: 'Government', icon: govt },
    { name: 'HUL', icon: hul },
    { name: 'Tupperware', icon: tupperware },
    { name: 'Yoho', icon: yoho },
    { name: 'Colgate', icon: colgate },

  ];

  const techPartnersRow1 = [
    { name: 'AI Trillion', icon: aitrillion },
    { name: 'Anscommerce', icon: ansCommerce },
    { name: 'App marker', icon: appMarker },
    { name: 'Google Partner', icon: googlePartner },
    { name: 'GOkwik', icon: gokwik },
    { name: 'Growave', icon: growave },
    { name: 'GupShup', icon: gupshup },
    { name: 'Hubspot', icon: hubspot },
    { name: 'Intrakt', icon: intrakt },
    { name: 'Invite Refrals', icon: inviteReferrals },
  ];

  const techPartnersRow2 = [
    { name: 'Lime Chat', icon: limeChat },
    { name: 'Payoneer', icon: payoneer },
    { name: 'Push Owl', icon: pushOwl },
    { name: 'Razorpay', icon: razorpay },
    { name: 'ShipRocket', icon: shipRocket },
    { name: 'SHIPTURTLE', icon: shipTurtle },
    { name: 'UniCommerce', icon: uniCommerce },
    { name: 'Wati', icon: wati },
    // { name: 'Wizzy', icon: wizzy },
  ];

  const row1 = activeTab === 'brands' ? partnerBrandsRow1 : techPartnersRow1;
  const row2 = activeTab === 'brands' ? partnerBrandsRow2 : techPartnersRow2;

  const renderLogo = (brand, index) => {
    if (brand.icon) {
      return (
        <div className="brand-card" key={index}>
          <img
            src={brand.icon}
            alt={brand.name}
            className="brand-image-logo"
            style={{ maxHeight: '45px', width: 'auto', objectFit: 'contain', filter: 'grayscale(100%) brightness(200%)' }}
          />
        </div>
      );
    }
    return (
      <div className="brand-card" key={index}>
        <span
          className="brand-text-logo"
          style={{
            fontFamily: brand.font === 'serif' ? 'Georgia, serif' :
              brand.font === 'cursive' ? 'cursive' : 'sans-serif',
            fontWeight: brand.bold ? '800' : '500',
            fontStyle: brand.italic ? 'italic' : 'normal',
            fontSize: brand.size === 'large' ? '32px' : '20px',
            textTransform: brand.name === 'NIVEA' || brand.name === 'VLCC' || brand.name === 'VI' ? 'uppercase' : 'none'
          }}
        >
          {brand.name}
        </span>
      </div>
    );
  };

  return (
    <section className="brand-section">
      <div className="brand-container">

        <h2 className="brand-title">Our Partner Brands & Tech Partners</h2>

        {/* Toggle Container */}
        <div className="brand-toggle-wrapper">
          <div className="brand-toggle">
            <button
              className={`toggle-btn ${activeTab === 'brands' ? 'active' : ''}`}
              onClick={() => setActiveTab('brands')}
            >
              Partner Brands
            </button>
            <button
              className={`toggle-btn ${activeTab === 'tech' ? 'active' : ''}`}
              onClick={() => setActiveTab('tech')}
            >
              Tech Partner
            </button>
          </div>
        </div>

        {/* Marquee Rows */}
        <div className="marquee-wrapper">

          {/* Row 1: Moves Left */}
          <div className="marquee row-left">
            <div className="marquee-content">
              {/* Duplicate the array to create seamless loop */}
              {[...row1, ...row1, ...row1].map((brand, idx) => renderLogo(brand, `r1-${idx}`))}
            </div>
          </div>

          {/* Row 2: Moves Right */}
          <div className="marquee row-right">
            <div className="marquee-content">
              {/* Duplicate the array to create seamless loop */}
              {[...row2, ...row2, ...row2].map((brand, idx) => renderLogo(brand, `r2-${idx}`))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Brand;
