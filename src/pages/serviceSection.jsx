import { useState } from "react";
// import { FiArrowDownRight, FiArrowDown } from "react-icons/fi";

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
      title: "Cloud & Infrastructure",
      number: "02",
      content: ["Cloud Setup", "DevOps", "Scalable Systems"],
    },
    {
      title: "Software Development",
      number: "03",
      content: ["Web Apps", "Mobile Apps", "Custom Software"],
    },
    {
      title: "E-Commerce Solutions",
      number: "04",
      content: ["Shopify", "WooCommerce", "Custom Stores"],
    },
  ];

  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="bg-black text-white py-20 px-6 md:px-16">
      
      {/* HEADING */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-semibold">
          Digital Services That Drive Results
        </h1>
        <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
          We build transformative digital experiences for the world’s leading
          brands by blending AI, design, and technology.
        </p>
      </div>

      {/* ACCORDION */}
      <div className="max-w-6xl mx-auto">
        {data.map((item, index) => (
          <div key={index} className="border-b border-gray-700">
            
            {/* HEADER */}
            <div
              onClick={() => toggle(index)}
              className="flex items-center justify-between py-6 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
              {activeIndex === index ? (
                    <span className="text-xl">↓</span>
                    ) : (
                    <span className="text-xl">↘</span>
                    )}

                <h2 className="text-2xl md:text-3xl">
                  {item.title}
                </h2>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <span className="text-2xl">{item.number}</span>
                <span className="tracking-widest">|||||</span>
              </div>
            </div>

            {/* CONTENT */}
            {activeIndex === index && (
              <div className="pb-8 pl-10">
                <ul className="space-y-5 text-lg text-gray-300">
                  {item.content.map((text, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}