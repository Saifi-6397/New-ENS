import { useState, useEffect, useRef } from 'react';
import './HeroSection.css';
import image1 from "../assets/heroImages/1.png";
import image2 from "../assets/heroImages/2.png";
import image3 from "../assets/heroImages/3.png";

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
    subheading: "High-performing Shopify builds for ambitious brands.",
    image: image3,
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [fade, setFade] = useState(false);
  const isScrolling = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 10000); // 10 seconds auto-rotate
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setFade(false);
    }, 600);
  };

  const prevSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setFade(false);
    }, 600);
  };

  const handleWheel = (e) => {
    if (isScrolling.current) return;

    if (e.deltaY > 50 || e.deltaX > 50) {
      isScrolling.current = true;
      nextSlide();
      setTimeout(() => {
        isScrolling.current = false;
      }, 1000); // Debounce scroll
    } else if (e.deltaY < -50 || e.deltaX < -50) {
      isScrolling.current = true;
      prevSlide();
      setTimeout(() => {
        isScrolling.current = false;
      }, 1000);
    }
  };

  const handleDotClick = (index) => {
    if (index === currentSlide) return;
    setFade(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setFade(false);
    }, 600);
  };

  const slide = slides[currentSlide];

  return (
    <section 
      className="hero-section" 
      onWheel={handleWheel}
      style={{ backgroundImage: `url(${slide.image})` }}
    >
      <div className={`hero-content-wrapper ${fade ? 'fade-out' : 'fade-in'}`}>
        
        {/* Text Content Overlay */}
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
              <svg 
                className="arrow-icon"
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="hero-pagination">
        {slides.map((_, idx) => (
          <button 
            key={idx} 
            className={`dot ${idx === currentSlide ? 'active' : ''}`}
            onClick={() => handleDotClick(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
