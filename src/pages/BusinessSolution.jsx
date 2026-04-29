import { useEffect, useState, useRef } from "react";
import confetti from 'canvas-confetti';

const cards = [
    {
        title: "Our Vision",
        desc: "Our vision is to drive a new era of development growth and productivity via realizing the full potential of IT services. We aim to be a leading IT service provider, delivering high-quality web and software development solutions in the competitive global marketplace. We are committed to guiding our customers toward success and building long-lasting partnerships grounded in trust.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" className="w-14 h-14">
                <circle cx="32" cy="32" r="32" fill="#E8850C" />
                <path d="M32 18l4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1 4-8z" fill="white" />
            </svg>
        ),
    },
    {
        title: "Our Mission",
        desc: "We value and uphold integrity in everything we do, understanding that our growth and success are built on the success of every client project. Our focus on operational and service excellence drives us to prioritize people, processes, and clients alike. We are committed to recruiting and retaining top talent, ensuring the highest quality while optimizing time and cost.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" className="w-14 h-14">
                <circle cx="32" cy="32" r="32" fill="#E8850C" />
                <path d="M22 42l10-20 10 20H22z" fill="white" />
                <circle cx="32" cy="18" r="3" fill="white" />
            </svg>
        ),
    },
    {
        title: "Core Values",
        desc: "ENS Enterprises began its journey in 2016 in Noida, India, with a vision to empower businesses through innovative technology solutions. Today, ENS is recognized as a leading technology and e-commerce solutions provider, earning accolades such as the Distinguished Entrepreneur Award in IT and being featured on national television for industry contributions.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" className="w-14 h-14">
                <circle cx="32" cy="32" r="32" fill="#E8850C" />
                <path d="M20 44V20h4v20h16v4H20z" fill="white" />
                <path d="M28 36l8-8 8 8" stroke="white" strokeWidth="3" fill="none" />
            </svg>
        ),
    },
];

const statsData = [
    { number: 3400, suffix: "+", label: "Happy Clients" },
    { number: 45, suffix: "+", label: "Global Expansion" },
    { number: 35, suffix: "+", label: "Agency Partners" },
    { number: 10, suffix: " Years", label: "Overall Experience", triggerConfetti: true },
];

const CountUp = ({ end, suffix, duration = 2000, startScroll, onComplete }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!startScroll) {
            setCount(0); // Reset count when not visible
            return;
        }

        let startTime = null;
        let animationFrame;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            setCount(Math.floor(progress * end));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(end);
                if (onComplete) onComplete();
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, startScroll, onComplete]);

    // Format number with commas for values >= 1000
    const formattedCount = count >= 1000 ? count.toLocaleString() : count;

    return (
        <h2
            className="text-[36px] md:text-[42px] font-bold leading-tight"
            style={{ fontFamily: "'Darker Grotesque', sans-serif" }}
        >
            {formattedCount}{suffix}
        </h2>
    );
};

export default function AISection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const confettiCount = useRef(0);
    const confettiTimer = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Set visible only when intersecting, but we don't disconnect 
                // so it can trigger again when scrolling back
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % cards.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section ref={sectionRef} className="bg-[#0a0a0a] text-white py-16 px-6 md:px-12 lg:px-20">
            {/* Heading */}
            <h1 className="text-center">
                <span className="text-[40px] md:text-[48px] lg:text-[54px] font-bold tracking-tight"
                    style={{ fontFamily: "'Darker Grotesque', sans-serif" }}>
                    Build Smarter Business with 
                </span>
            </h1>
            <h1 className="text-center mb-14">
                <span className="text-[40px] md:text-[48px] lg:text-[54px] font-bold tracking-tight"
                    style={{ fontFamily: "'Darker Grotesque', sans-serif" }}>
                    AI-Powered Solutions
                </span>
            </h1>

            {/* Main Grid: Left slider + Right stats */}
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6 items-stretch">

                {/* ── LEFT: Card Slider ── */}
                <div className="relative bg-[#111111] rounded-[20px] overflow-hidden flex flex-col justify-between min-h-[420px]">
                    {/* Slides */}
                    <div className="relative flex-1 overflow-hidden">
                        {cards.map((card, index) => (
                            <div
                                key={index}
                                className={`absolute inset-0 p-8 pt-10 flex flex-col ${activeIndex === index
                                        ? "opacity-100 translate-x-0 transition-all duration-700 ease-in-out"
                                        : "opacity-0 translate-x-full pointer-events-none"
                                    }`}
                            >
                                {/* Icon */}
                                {/* <div className="mb-2">{card.icon}</div> */}

                                {/* Title */}
                                <h2
                                    className="text-[24px] font-bold mb-4 flex items-center gap-3"
                                    style={{ fontFamily: "'Darker Grotesque', sans-serif" }}
                                >
                                    {card.icon}  {card.title} 
                                </h2>

                                {/* Description */}
                                <p
                                    className="text-[#9ca3af] text-[18px] leading-relaxed max-w-[600px]"
                                    style={{ fontFamily: "'Darker Grotesque', sans-serif", fontWeight: 500 }}
                                >
                                    {card.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Dots */}
                    <div className="flex gap-2.5 px-8 pb-8">
                        {cards.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`h-[3px] rounded-full transition-all duration-500 cursor-pointer ${activeIndex === index
                                        ? "w-16 bg-white"
                                        : "w-16 bg-[#333333]"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* ── RIGHT: Stats Grid ── */}
                <div className="grid grid-cols-2 gap-4">
                    {statsData.map((stat, index) => (
                        <div
                            key={index}
                            onMouseEnter={(e) => {
                                if (stat.triggerConfetti && confettiCount.current < 10) {
                                    confettiCount.current += 1;
                                    if (!confettiTimer.current) {
                                        confettiTimer.current = setTimeout(() => {
                                            confettiCount.current = 0;
                                            confettiTimer.current = null;
                                        }, 60000);
                                    }
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const x = (rect.left + rect.width / 2) / window.innerWidth;
                                    const y = (rect.top + rect.height / 2) / window.innerHeight;
                                    confetti({
                                        particleCount: 150,
                                        spread: 70,
                                        origin: { x, y },
                                        colors: ['#f97316', '#fb923c', '#ffffff']
                                    });
                                }
                            }}
                            className={`bg-[#111111] rounded-[20px] p-8 flex flex-col justify-center transition-all duration-500 border border-[#3d2e1a] shadow-[0_0_15px_rgba(200,122,26,0.05)] hover:border-[#c87a1a] hover:shadow-[0_0_30px_rgba(200,122,26,0.3)] ${
                                index === 0 ? "rounded-br-none " : 
                                index === 1 ? "rounded-bl-none" :
                                index === 2 ? "rounded-tr-none" :
                                "rounded-tl-none"
                            }`}
                        >
                             <CountUp 
                                 end={stat.number} 
                                 suffix={stat.suffix} 
                                 startScroll={isVisible} 
                             />
                            <p
                                className="text-[#9ca3af] text-base mt-2"
                                style={{ fontFamily: "'Darker Grotesque', sans-serif", fontWeight: 500 }}
                            >
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}