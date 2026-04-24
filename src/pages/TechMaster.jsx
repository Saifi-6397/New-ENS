import React, { useState } from 'react';

const techData = {
  Frontend: [
    { name: 'React js', category: 'Frontend', icon: 'react' },
    { name: 'Next js', category: 'Framework', icon: 'next' },
    { name: 'Angular', category: 'Frontend', icon: 'angular' },
    { name: 'Vue js', category: 'Frontend', icon: 'vue' },
    { name: 'HTML5', category: 'Markup', icon: 'html5' },
    { name: 'Tailwind', category: 'Styling', icon: 'tailwind' },
    { name: 'Figma', category: 'UI UX Design', icon: 'figma' },
    { name: 'TypeScript', category: 'Language', icon: 'typescript' },
  ],
  Backend: [
    { name: 'Node js', category: 'Backend', icon: 'node' },
    { name: 'Python', category: 'Language', icon: 'python' },
    { name: 'Django', category: 'Framework', icon: 'django' },
    { name: 'Java', category: 'Language', icon: 'java' },
    { name: 'MongoDB', category: 'Database', icon: 'mongodb' },
    { name: 'PostgreSQL', category: 'Database', icon: 'postgresql' },
    { name: 'AWS', category: 'Cloud', icon: 'aws' },
    { name: 'Docker', category: 'DevOps', icon: 'docker' },
  ],
  CMS: [
    { name: 'Wordpress', category: 'CMS', icon: 'wordpress' },
    { name: 'Shopify', category: 'E-commerce', icon: 'shopify' },
    { name: 'Webflow', category: 'Builder', icon: 'webflow' },
    { name: 'Magento', category: 'E-commerce', icon: 'magento' },
    { name: 'Strapi', category: 'Headless CMS', icon: 'strapi' },
    { name: 'Contentful', category: 'Headless CMS', icon: 'contentful' },
    { name: 'Ghost', category: 'Blogging', icon: 'ghost' },
    { name: 'Wix', category: 'Builder', icon: 'wix' },
  ],
};

const TechIcon = ({ type }) => {
  return (
    <div className="w-10 h-10 bg-[#333333] rounded-[10px] flex items-center justify-center shrink-0">
      <span className="text-white font-bold text-[18px]">
        {type.substring(0, 1).toUpperCase()}
      </span>
    </div>
  );
};

export default function TechMaster() {
  const [activeTab, setActiveTab] = useState('Frontend');
  const tabs = ['Frontend', 'Backend', 'CMS'];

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
                className={`px-6 py-2.5 rounded-full text-[15px] font-medium transition-all duration-300 ${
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
                <TechIcon type={tech.icon} />
                <div>
                  <h3
                    className="text-white text-[18px] font-medium mb-0.5"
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
