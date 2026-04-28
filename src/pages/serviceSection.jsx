import { useState } from "react";

export default function ServicesSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const data = [
        {
            title: "Advanced Technologies",
            number: "01",
            content: [
                "AI, IoT & Blockchain Solutions",
                "Chatbots & Virtual Assistants",
                "Machine Learning (ML)",
                "Predictive Analytics",
            ],
        },
                {
            title: "E-Commerce Solutions",
            number: "02",
            content: ["Shopify", "WooCommerce", "Custom Stores"],
        },
        {
            title: "Software Development",
            number: "03",
            content: ["Web Apps", "Mobile Apps", "Custom Software"],
        },
                {
            title: "Cloud & Infrastructure",
            number: "04",
            content: ["Cloud Setup", "DevOps", "Scalable Systems"],
        },

    ];

    const toggle = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <div className="bg-black text-white py-24 px-6 md:px-16 lg:px-24">

            {/* HEADING */}
            <div className="text-center mb-20">
                <h1
                    className="text-[36px] md:text-[54px] lg:text-[60px] font-semibold leading-[1.1] tracking-tight mb-8"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                >
                    Intelligent Digital Solutions For<br />Modern Business Growth
                </h1>
                <p
                    className="text-[#d4d4d8] text-[16px] md:text-[18px] max-w-[800px] mx-auto leading-relaxed font-light"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                >
                    We help brands unlock faster growth through AI-powered innovation, seamless digital<br className="hidden md:block" /> experiences, and strategic technology built for long-term success.
                </p>
            </div>

            {/* ACCORDION */}
            <div className="max-w-[1100px] mx-auto border-t border-[#27272a]">
                {data.map((item, index) => {
                    const isActive = activeIndex === index;
                    return (
                        <div
                            key={index}
                            className={`border-b border-[#27272a] transition-colors duration-300`}
                        >

                            {/* HEADER */}
                            <div
                                onClick={() => toggle(index)}
                                className={`flex items-center justify-between py-6 md:py-8 cursor-pointer px-4 md:px-8 transition-all duration-300 border-b border-[#27272a] ${isActive ? 'bg-[#18181b]' : 'bg-transparent'}`}
                            >
                                <div className="flex items-center gap-5">
                                    {/* Arrow Icon */}
                                    <div className="text-white flex-shrink-0 flex items-center justify-center">
                                        {isActive ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.2" stroke="currentColor" className="w-7 h-7">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m0 0l-6-6m6 6l6-6" />
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.2" stroke="currentColor" className="w-7 h-7">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12m0 0v-8.25m0 8.25H9.75" />
                                            </svg>
                                        )}
                                    </div>

                                    <h1
                                        className="text-[22px] md:text-[28px] font-normal tracking-wide"
                                        style={{ fontFamily: "'Inter', sans-serif" }}
                                    >
                                        {item.title}
                                    </h1>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className="text-[24px] md:text-[28px] text-white font-light" style={{ fontFamily: "'Inter', sans-serif" }}>
                                        {item.number}
                                    </span>
                                    <div className="flex gap-[5px]">
                                        {[...Array(4)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-[3px] h-[16px] ${i <= index ? "bg-white" : "bg-[#3f3f46]"
                                                    }`}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* CONTENT */}
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? 'max-h-[500px] opacity-100 pb-12' : 'max-h-0 opacity-0 pb-0'}`}
                            >
                                <div className="pl-[76px] pr-4 pt-4 md:pt-6">
                                    <ul className="space-y-6">
                                        {item.content.map((text, i) => (
                                            <li key={i} className="flex items-center gap-5 text-[16px] md:text-[18px] text-[#d4d4d8] font-normal text-xl cursor-pointer">
                                                <span className="w-1.5 h-1.5 bg-[#71717a] rounded-full flex-shrink-0"></span>
                                                <span style={{ fontFamily: "'Inter', sans-serif" }}>{text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                        </div>
                    );
                })}
            </div>
        </div>
    );
}