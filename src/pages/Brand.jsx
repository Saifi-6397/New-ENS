import { useState } from 'react';
import './Brand.css';

const Brand = () => {
  const [activeTab, setActiveTab] = useState('brands');

  // Sample data for logos
  const partnerBrandsRow1 = [
    { name: 'Blackberrys', font: 'serif' },
    { name: 'Snapdeal', font: 'sans-serif' },
    { name: 'Optimum Nutrition', font: 'sans-serif', bold: true },
    { name: 'Bata', font: 'cursive' },
    { name: 'NIVEA', font: 'sans-serif', bold: true },
    { name: 'Paytm', font: 'sans-serif', bold: true },
    { name: 'Samsung', font: 'sans-serif' },
    { name: 'PUMA', font: 'sans-serif', bold: true }
  ];

  const partnerBrandsRow2 = [
    { name: 'REDTAPE', font: 'sans-serif', italic: true, bold: true },
    { name: 'VI', font: 'sans-serif', bold: true, size: 'large' },
    { name: 'CUREVEDA', font: 'sans-serif', bold: true },
    { name: 'VLCC', font: 'serif' },
    { name: 'LG', font: 'sans-serif' },
    { name: 'Nike', font: 'sans-serif', italic: true, bold: true },
    { name: 'Adidas', font: 'sans-serif', bold: true },
    { name: 'Sony', font: 'serif' }
  ];

  const techPartnersRow1 = [
    { name: 'Microsoft', font: 'sans-serif' },
    { name: 'Google', font: 'sans-serif' },
    { name: 'AWS', font: 'sans-serif', bold: true },
    { name: 'IBM', font: 'sans-serif', bold: true },
    { name: 'Oracle', font: 'sans-serif', bold: true },
    { name: 'SAP', font: 'sans-serif' },
    { name: 'Salesforce', font: 'sans-serif' },
    { name: 'Adobe', font: 'sans-serif', bold: true }
  ];

  const techPartnersRow2 = [
    { name: 'Intel', font: 'sans-serif' },
    { name: 'Cisco', font: 'sans-serif' },
    { name: 'Dell', font: 'sans-serif', bold: true },
    { name: 'HP', font: 'sans-serif', italic: true },
    { name: 'Nvidia', font: 'sans-serif', bold: true },
    { name: 'VMware', font: 'sans-serif' },
    { name: 'Red Hat', font: 'sans-serif', bold: true },
    { name: 'Snowflake', font: 'sans-serif' }
  ];

  const row1 = activeTab === 'brands' ? partnerBrandsRow1 : techPartnersRow1;
  const row2 = activeTab === 'brands' ? partnerBrandsRow2 : techPartnersRow2;

  const renderLogo = (brand, index) => {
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
          {brand.name === 'Snapdeal' && <span style={{color: '#E02020', marginRight: '5px'}}>⬢</span>}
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
