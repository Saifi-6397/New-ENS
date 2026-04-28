import React, { useState } from 'react';
import ReactIcon from '../assets/React.png';
import nextIcon from '../assets/next.png';
import angularIcon from '../assets/angular.png';
import vueIcon from '../assets/Vue.png';
import wordpress from '../assets/wordpress.png';
import figmaIcon from '../assets/figma.png';
import typescriptIcon from '../assets/TS 1.png';
import shopifyIcon from '../assets/spf 1.png'; 
import magento from '../assets/megento.png';
import joomla from '../assets/jom.png';
import prestashop from '../assets/presta.png';
import bigCommerce from '../assets/Bigg.png';
import squareSpace from '../assets/sqr.png';
import nodejs from '../assets/nodejs.png';
import docker from '../assets/docker.png';
import kubernetes from '../assets/kuber.png';
import python from '../assets/python.png';
import redis from '../assets/redis.png';
import mysql from '../assets/mysql.png';
import postgracesql from '../assets/postgrr.png';
import smartcheckout from '../assets/shopifylogo/checkoutplus.webp';
import smartage from '../assets/shopifylogo/age.webp';
import zipcode from '../assets/shopifylogo/zipcode.webp';
import rating from '../assets/shopifylogo/rating.webp';
import sms from '../assets/shopifylogo/sms.webp';
import loyality from "../assets/shopifylogo/DS.png";
import php from '../assets/php.png';
import fluter from '../assets/flutter.png';
import Drupal from '../assets/Drupal.png';

const techData = {
  Frontend: [

    { name: 'React js', category: 'Web-Development', icon: ReactIcon },
    { name: 'Next js', category: 'Web-Development', icon: nextIcon },
    { name: 'Angular', category: 'Web-Development', icon: angularIcon },
    { name: 'Vue js', category: 'Web-Development', icon: vueIcon },
    { name: "Flutter", category: "Mobile Development", icon: fluter },
    { name: 'React-Native', category: 'Mobile Development', icon: ReactIcon },
    { name: 'Figma', category: 'UI UX Design', icon: figmaIcon },
    { name: 'TypeScript', category: 'Language', icon: typescriptIcon },
  ],
  Backend: [
    { name: 'Node js', category: 'Backend', icon: nodejs },
    { name: 'Python', category: 'Language', icon: python },
    { name: 'MY SQL', category: 'Database', icon: mysql },
    { name: 'PostgreSQL', category: 'Database', icon: postgracesql },
    { name: 'Redis', category: 'Cache', icon: redis },
    { name: 'Docker', category: 'Devops', icon: docker },
    { name: 'Kubernetes', category: 'Cloud', icon: kubernetes },
    { name: 'Php', category: 'Language', icon: php },
  ],
  CMS: [
    { name: 'Wordpress', category: 'CMS', icon: wordpress },
    { name: 'Magento', category: 'E-commerce', icon: magento },
    { name: 'Drupal', category: 'Traditional CMS', icon: Drupal },
    { name: 'Joomla', category: 'Traditional CMS', icon: joomla },
    { name: 'Prestashop', category: 'E-commerce', icon: prestashop },
    { name: 'Bigcommerce', category: 'E-commerce', icon: bigCommerce },
    { name: 'Squarespace', category: 'Frontend', icon: squareSpace },
    { name: 'Shopify', category: 'E-commerce', icon: shopifyIcon },
  ],
  'Our Apps': [
    { name: 'Checkout Plus', category: 'Public', icon: smartcheckout },
    { name: 'Zipcode Tracker', category: 'Public', icon: zipcode },
    { name: 'SMS Notification', category: 'Public', icon: sms },
    { name: 'Age Verification', category: 'Public', icon: smartage },
    { name: 'Ratings & Review', category: 'Public', icon: rating },
    { name: 'Loyalty', category: 'Custom', icon: loyality },
    { name: 'Subscription', category: 'Custom', icon: shopifyIcon },
    
  ],
};

const TechIcon = ({ icon, name }) => {
  const isImageUrl = icon && (typeof icon !== 'string' || icon.includes('/') || icon.startsWith('data:'));

  return (
    <div className="w-10 h-10 flex items-center justify-center shrink-0">
      {isImageUrl ? (
        <div className="w-[90px] h-[50px] bg-[#333333] rounded-[10px] flex items-center justify-center">
        <img src={icon} alt={name} className="h-[30px] object-contain" />
          </div>
      ) : (
        <div className="w-full h-full bg-[#333333] rounded-[10px] flex items-center justify-center">
          <span className="text-white font-bold text-[18px]">
            {name.substring(0, 1).toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
};

export default function TechMaster() {
  const [activeTab, setActiveTab] = useState('Frontend');
  const tabs = ['Frontend', 'Backend', 'CMS', 'Our Apps'];

  return (
    <section className="bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1200px] mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <h2
            className="text-[36px] md:text-[42px] lg:text-[48px] font-bold text-white tracking-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Technology We Master
          </h2>

          {/* Tabs */}
          <div className="flex p-1 rounded-full border border-[#E8850C] self-start md:self-auto w-max">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full text-[15px] font-medium transition-all duration-300 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-white text-black'
                    : 'text-white hover:text-gray-300'
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Box */}
        {/* We use a grid gap approach to simulate the 1px inner borders easily */}
        <div className="bg-[#222222] border border-[#222222] rounded-[12px] overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#222222]">
            {techData[activeTab].map((tech, index) => (
              <div
                key={index}
                className="bg-[#111111] p-8 flex items-center gap-4 transition-colors hover:bg-[#1a1a1a]"
              >
                <TechIcon icon={tech.icon} name={tech.name} />
                <div>
                  <h3
                    className="text-white text-2xl font-medium mb-0.5"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {tech.name}
                  </h3>
                  <p
                    className="text-[#999999] text-[13px]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {tech.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
