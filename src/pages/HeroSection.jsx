import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import image1 from "../assets/heroImages/1.png";
import image2 from "../assets/heroImages/2.png";
import image3 from "../assets/heroImages/3.png";
import shopify from "../assets/heroImages/Frame 73.png";
import magento from "../assets/heroImages/Frame 74.png";
import woocommerce from "../assets/heroImages/Frame 72.png";
import './HeroSection.css';
 
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
 
const slides = [
  {
    id: 0,
    headingLine1: "AI For Us",
    headingLine2: "Means <span class='highlight'>Applied</span>",
    headingLine3: "Intelligence",
    subheading: "Intelligent products designed to solve real business problems.",
    image: image1,
  },
  {
    id: 1,
    headingLine1: "Beyond The Traditional",
    headingLine2: " <span class='highlight'>Agency Stack</span>",
    headingLine3: "",
    subheading: "IoT, cloud and blockchain solutions for secure & scalable Infrastructure.",
    image: image2,
  },
  {
    id: 2,
    headingLine1: "Ecommerce -",
    headingLine2: "Engineered &",
    headingLine3: "<span class='highlight'>Delivered</span>",
    subheading: "High-performing Shopify builds for ambitious digital brands.",
    image: image3,
  }
];
 
const HeroSection = () => {
  const containerRef = useRef(null);
  const slidesRef = useRef([]);
  const [activeSlide, setActiveSlide] = useState(0);
 
  useEffect(() => {
    const cards = slidesRef.current;
   
    // GSAP Context for easy cleanup
    let ctx = gsap.context(() => {
      // Stacking effect
      cards.forEach((card, index) => {
        if (index === cards.length - 1) {
          // Trigger for the last slide to handle Enter/Back
          ScrollTrigger.create({
            trigger: card,
            start: "top top",
            onEnter: () => setActiveSlide(index),
            onEnterBack: () => setActiveSlide(index),
          });
          return;
        }
 
        gsap.to(card, {
          scale: 0.8,
          opacity: 0.5,
          scrollTrigger: {
            trigger: card,
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true,
            pinSpacing: false,
            onEnter: () => setActiveSlide(index),
            onEnterBack: () => setActiveSlide(index),
          }
        });
      });

      // Hide pagination when leaving hero section
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        onToggle: self => {
          gsap.to(".hero-pagination", {
            opacity: self.isActive ? 1 : 0,
            pointerEvents: self.isActive ? "all" : "none",
            duration: 0.3
          });
        }
      });
    }, containerRef);
 
    return () => ctx.revert();
  }, []);
 
  const handleDotClick = (index) => {
    const target = slidesRef.current[index];
    if (target) {
      gsap.to(window, {
        scrollTo: {
          y: target,
          autoKill: true
        },
        duration: 1,
        ease: "power2.inOut"
      });
    }
  };
 
  return (
    <div className="hero-scroll-container" ref={containerRef}>
      {slides.map((slide, index) => (
        <section
          key={slide.id}
          className="hero-section"
          ref={el => slidesRef.current[index] = el}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          {/* Spotlight Effect */}
          <div className="hero-spotlight"></div>
 
          <div className="hero-content-wrapper fade-in">
            <div className="hero-text-overlay">
              <h1 className="hero-heading">
                <span dangerouslySetInnerHTML={{ __html: slide.headingLine1 }} /> <br/>
                <span dangerouslySetInnerHTML={{ __html: slide.headingLine2 }} /> <br/>
                <span dangerouslySetInnerHTML={{ __html: slide.headingLine3 }} />
              </h1>
              <p className="hero-subheading">{slide.subheading}</p>
             
              <div className="hero-actions">
                <button className="btn-get-started">Get Started</button>
                <button className="btn-arrow">
                  <svg className="arrow-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Floating platform badges — only on slide 3 (Ecommerce) */}
          {index === 2 && (
            <div className="hero-platform-badges">
              <img src={shopify}    alt="Shopify"    className="platform-badge badge-shopify" />
              <img src={magento}    alt="Magento"    className="platform-badge badge-magento" />
              <img src={woocommerce} alt="WooCommerce" className="platform-badge badge-woocommerce" />
            </div>
          )}
        </section>
      ))}
 
      {/* Pagination Dots (Fixed overlay) */}
      <div className="hero-pagination">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`dot ${activeSlide === idx ? 'active' : ''}`}
            onClick={() => handleDotClick(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
 
export default HeroSection;