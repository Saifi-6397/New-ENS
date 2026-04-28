import { useEffect, useRef, useState, useCallback } from 'react';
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
  const isManualNav = useRef(false);
  const activeSlideRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);

  // Keep ref in sync with state
  const updateActiveSlide = useCallback((index) => {
    activeSlideRef.current = index;
    setActiveSlide(index);
  }, []);
 
  useEffect(() => {
    const cards = slidesRef.current;
   
    // GSAP Context for easy cleanup
    let ctx = gsap.context(() => {

      // --- SCROLL ANIMATION: Overlapping/Stacking ---
      // Each slide (except the last) gets pinned in place.
      // The next slide scrolls up and covers it from below.
      // This creates the "card stack" effect.
      cards.forEach((card, index) => {
        // Dot synchronization trigger
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
          onToggle: self => {
            if (self.isActive && !isManualNav.current) {
              updateActiveSlide(index);
            }
          }
        });

        if (index === cards.length - 1) return; // Last card doesn't animate out
 
        // Stacking: pin the card, scale down + fully fade as next card overlaps
        gsap.to(card, {
          scale: 0.9,
          opacity: 0,
          filter: "blur(4px)",
          scrollTrigger: {
            trigger: card,
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true,
            pinSpacing: false,
          }
        });
      });

      // Hide pagination when leaving hero section
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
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
  }, [updateActiveSlide]);

  // --- MANUAL DOT CLICK: Slide-to-Left Animation ---
  const handleDotClick = (targetIndex) => {
    const currentIndex = activeSlideRef.current;
    if (targetIndex === currentIndex) return;

    const cards = slidesRef.current;
    const currentCard = cards[currentIndex];
    const targetCard = cards[targetIndex];
    if (!currentCard || !targetCard) return;

    // Set manual navigation flag to prevent ScrollTrigger interference
    isManualNav.current = true;

    const direction = targetIndex > currentIndex ? 1 : -1; // 1 = forward, -1 = backward

    // Create a timeline for the slide-to-left (or right) transition
    const tl = gsap.timeline({
      onComplete: () => {
        // After animation, scroll to the target card's position so
        // ScrollTrigger state stays in sync
        const targetY = targetCard.offsetTop;
        window.scrollTo({ top: targetY, behavior: 'instant' });
        
        // Reset transforms set by manual animation
        gsap.set(currentCard, { xPercent: 0, opacity: 1, scale: 1, zIndex: '' });
        gsap.set(targetCard, { xPercent: 0, opacity: 1, scale: 1, zIndex: '' });

        // Refresh ScrollTrigger to resync
        ScrollTrigger.refresh();

        updateActiveSlide(targetIndex);

        // Small delay before re-enabling scroll-based updates
        setTimeout(() => {
          isManualNav.current = false;
        }, 100);
      }
    });

    // Bring both cards to the front for the animation
    gsap.set(currentCard, { zIndex: 10 });
    gsap.set(targetCard, { zIndex: 11, xPercent: direction * 100, opacity: 1, scale: 1 });

    // Animate: current card slides out, target card slides in
    tl.to(currentCard, {
      xPercent: -direction * 100,
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      ease: "power3.inOut"
    }, 0);

    tl.to(targetCard, {
      xPercent: 0,
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: "power3.inOut"
    }, 0);

    // Update dot immediately for responsiveness
    updateActiveSlide(targetIndex);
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
 
          <div className="hero-content-wrapper">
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

          {/* Scroll hint — only on the first slide */}
          {index === 0 && (
            <div className="hero-scroll-hint">
              <div className="scroll-mouse">
                <div className="scroll-wheel"></div>
              </div>
              <span className="scroll-text">Scroll</span>
            </div>
          )}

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