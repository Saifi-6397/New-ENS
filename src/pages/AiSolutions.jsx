import { useState } from 'react';
import './AiSolutions.css';
import aiChatBot from "../assets/2img.png"
import ensWealth from "../assets/1img.jpg"
import ocr1 from "../assets/3img.jpg"
import ocr2 from "../assets/img4.png"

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
    image: aiChatBot,
    leftBg: '#e8e8fc', // light purple matching the design
    rightBg: '#fdfaf5' // light beige matching the design
  },
  {
    id: 'enswealth',
    tabLabel: 'ENS Wealth',
    label: 'ENS WEALTH (STOCK PREDICATION)',
    heading: 'Simplifying Financial Growth With Smart Automation',
    features: [
      'Automated financial tracking',
      'Smarter client engagement',
      'Real-time reporting and insights',
      'Workflow optimization',
      'Secure and scalable infrastructure',
      'Better decision-making with AI insights'
    ],
    image: ensWealth,
    leftBg: '#eaf4ea', // light green
    rightBg: '#fdfaf5'
  },
  {
    id: 'ocr',
    tabLabel: 'OCR',
    label: 'OCR',
    heading: 'Turn Documents Into Actionable Digital Data. Superfast !!',
    features: [
      'Invoice and form automation',
      'Reduced manual data entry',
      'Improved operational efficiency',
      'Secure document processing',
      'Easy integration with existing systems'
    ],
    image: ocr1,
    secondaryImage: ocr2, // Overlay image
    leftBg: '#e6f0fa',
    rightBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    rightIsGradient: true
  }
];

const AiSolutions = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  const handleTabClick = (index) => {
    if (index === activeTab) return;
    setIsChanging(true);
    setTimeout(() => {
      setActiveTab(index);
      setIsChanging(false);
    }, 400);
  };

  const activeData = tabContent[activeTab];

  return (
    <section className="ai-solutions-section">
      <div className="ai-solutions-container">
        <h2 className="ai-solutions-title reveal-text">
          Transforming Your Business With<br />
          <span className="highlight-text">Intelligent AI Solutions</span>
        </h2>

        {/* Tabs */}
        <div className="ai-tabs-wrapper">
          <div className="ai-tabs-container">
            {tabContent.map((tab, index) => (
              <button
                key={tab.id}
                className={`ai-tab-btn ${activeTab === index ? 'active' : ''}`}
                onClick={() => handleTabClick(index)}
              >
                {tab.tabLabel}
                {activeTab === index && <span className="active-indicator"></span>}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className={`ai-content-wrapper ${isChanging ? 'fade-out' : 'fade-in'}`}>
          {/* Left Column */}
          <div
            className="ai-content-left"
            style={{ backgroundColor: activeData.leftBg }}
          >
            <div className="ai-content-label">{activeData.label}</div>
            <h3 className="ai-content-heading">{activeData.heading}</h3>
            <ul className="ai-content-list">
              {activeData.features.map((feature, idx) => (
                <li key={idx} style={{ animationDelay: `${idx * 0.1}s` }} className="list-item-animate">
                  <span className="bullet-dot"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column */}
          <div
            className="ai-content-right"
            style={
              activeData.rightIsGradient
                ? { background: activeData.rightBg }
                : { backgroundColor: activeData.rightBg }
            }
          >
            <div className="image-aura"></div>
            <img src={activeData.image} alt={activeData.label} className={`ai-feature-image ${activeData.secondaryImage ? 'shifted' : ''}`} />
            {activeData.secondaryImage && (
              <img src={activeData.secondaryImage} alt={`${activeData.label} secondary`} className="ai-feature-image-secondary" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiSolutions;