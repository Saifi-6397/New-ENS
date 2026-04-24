import { useState } from 'react';
import './AiSolutions.css';
 
const tabContent = [
  {
    id: 'chatbot',
    tabLabel: 'AI Chat Bot',
    label: 'AI Chat Bot (VIBE Connect)',
    heading: 'Instant Support. Higher Retention. Faster Conversions.',
    features: [
      'Instant response to customer inquiries',
      'WhatsApp and website integration',
      'Lead generation and qualification',
      'Automated order tracking and support',
      'Personalized customer engagement'
    ],
    image: '/images/ai_chatbot.png',
    leftBg: '#e8e8fc', // light purple matching the design
    rightBg: '#fdfaf5' // light beige matching the design
  },
  {
    id: 'enswealth',
    tabLabel: 'ENS Wealth',
    label: 'ENS Wealth',
    heading: 'Intelligent Wealth Management at Your Fingertips.',
    features: [
      'Real-time portfolio tracking and analytics',
      'AI-driven investment recommendations',
      'Automated risk assessment and profiling',
      'Seamless integration with banking APIs',
      'Secure and compliant financial data handling'
    ],
    image: '/images/ens_wealth.png',
    leftBg: '#eaf4ea', // light green
    rightBg: '#fdfaf5'
  },
  {
    id: 'ocr',
    tabLabel: 'OCR',
    label: 'Intelligent OCR',
    heading: 'Digitize Documents with Precision and Speed.',
    features: [
      'Extract data from invoices and receipts instantly',
      'High accuracy across multiple languages',
      'Automated data entry and verification',
      'Seamless ERP and CRM integration',
      'Reduce manual processing errors by 99%'
    ],
    image: '/images/slide2.png', // Fallback image since OCR generation hit rate limit
    leftBg: '#e6f0fa', // light blue
    rightBg: '#fdfaf5'
  }
];
 
const AiSolutions = () => {
  const [activeTab, setActiveTab] = useState(0);
 
  const activeData = tabContent[activeTab];
 
  return (
    <section className="ai-solutions-section">
      <div className="ai-solutions-container">
       
        <h2 className="ai-solutions-title">
          Transforming Your Business With<br />
          Intelligent AI Solutions
        </h2>
 
        {/* Tabs */}
        <div className="ai-tabs-wrapper">
          <div className="ai-tabs-container">
            {tabContent.map((tab, index) => (
              <button
                key={tab.id}
                className={`ai-tab-btn ${activeTab === index ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                {tab.tabLabel}
                {activeTab === index && <span className="active-indicator"></span>}
              </button>
            ))}
          </div>
        </div>
 
        {/* Content Area */}
        <div className="ai-content-wrapper">
          {/* Left Column */}
          <div
            className="ai-content-left"
            style={{ backgroundColor: activeData.leftBg }}
          >
            <div className="ai-content-label">{activeData.label}</div>
            <h3 className="ai-content-heading">{activeData.heading}</h3>
            <ul className="ai-content-list">
              {activeData.features.map((feature, idx) => (
                <li key={idx}>
                  <span className="bullet-dot"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
 
          {/* Right Column */}
          <div
            className="ai-content-right"
            style={{ backgroundColor: activeData.rightBg }}
          >
            <img src={activeData.image} alt={activeData.label} className="ai-feature-image" />
          </div>
        </div>
 
      </div>
    </section>
  );
};
 
export default AiSolutions;