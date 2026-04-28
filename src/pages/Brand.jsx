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
    { name: 'Yoho', icon: yoho  },
    { name: 'Colgate', icon: colgate },

  ];

  const techPartnersRow1 = [
    { name: 'Microsoft', font: 'sans-serif' },
    { name: 'Google', font: 'sans-serif' },
    { name: 'AWS', font: 'sans-serif', bold: true },
    { name: 'IBM', font: 'sans-serif', bold: true },
    { name: 'Oracle', font: 'sans-serif', bold: true },
    { name: 'SAP', font: 'sans-serif' },
  ];

  const techPartnersRow2 = [
    { name: 'Intel', font: 'sans-serif' },
    { name: 'Cisco', font: 'sans-serif' },
    { name: 'Dell', font: 'sans-serif', bold: true },
    { name: 'HP', font: 'sans-serif', italic: true },
    { name: 'Nvidia', font: 'sans-serif', bold: true },
    { name: 'Snowflake', font: 'sans-serif' }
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
