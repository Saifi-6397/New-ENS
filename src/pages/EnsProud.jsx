import { useState } from 'react';
import ONiamge from '../assets/ON image.png';
import LAKME from '../assets/LAKME.png';
import Rajnigandha from '../assets/Rajnigandha.png';
import LiquidIV from '../assets/Liquid I.V.png';
import Imagine from '../assets/Imagine.png';
import women from '../assets/W 4 Women.png';



const projects = [
  {
    id: 1,
    title: "Optimum Nutrition",
    tags: ["Design", "Development"],
    bgImage: ONiamge, 
    // Sample video URL for hover effect
    videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" 
  },
  {
    id: 2,
    title: "Liquid I.V.",
    tags: ["Design", "Development"],
    bgImage: LiquidIV,
    videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
  },
  {
    id: 3,
    title: "Bloom",
    tags: ["Design"],
    bgImage: LAKME,
    videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
  },
  {
    id: 4,
    title: "Walks Paris",
    tags: ["Design", "Branding"],
    bgImage: Imagine,
    videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
  },
  {
    id: 5,
    title: "Rajnigandha",
    tags: ["Design", "Development"],
    bgImage: Rajnigandha,
    videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
  },
  {
    id: 6,
    title: "Mac for students",
    tags: ["Development"],
    bgImage: women,
    videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  }
];

export default function EnsPortfolio() {
  return (
    <div className="bg-[#0a0a0a] text-white py-24 px-6 md:px-12 lg:px-20 font-sans border-t border-[#1a1a1a]">
      
      {/* HEADING */}
      <div className="text-center mb-20">
        <h2 
          className="text-[36px] md:text-[48px] lg:text-[54px] font-semibold tracking-tight" 
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Trusted by Brands. Proven by Results
        </h2>
      </div>

      {/* GRID */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

    </div>
  );
}

function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group flex flex-col gap-6 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative w-full aspect-[4/4.5] md:aspect-[4/4.8] bg-[#111] overflow-hidden">
        {/* Background Image */}
        <img 
          src={project.bgImage} 
          alt={project.title} 
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
            isHovered ? 'blur-md scale-110' : 'blur-0 scale-100'
          }`}
        />
        
        {/* Dark overlay for better video contrast */}
        <div 
          className={`absolute inset-0 bg-black/40 transition-opacity duration-700 ease-in-out ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        ></div>

        {/* Video Overlay */}
        <div 
          className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
            isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="w-[85%] rounded-[12px] overflow-hidden shadow-2xl">
            {isHovered && (
               <video 
                src={project.videoSrc} 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-auto object-cover"
              />
            )}
          </div>
        </div>
      </div>

      {/* Info Section - Remains in DOM to prevent layout shift, but fades in on hover */}
      <div 
        className={`flex justify-between items-start transition-opacity duration-500 ease-in-out ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <h3 
          className="text-white text-xl md:text-[22px] font-semibold tracking-wide" 
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {project.title}
        </h3>
        <div className="flex flex-col gap-2 items-end">
          {project.tags.map(tag => (
            <span 
              key={tag} 
              className="bg-white text-black px-4 py-1.5 rounded-full text-[12.5px] font-semibold leading-none"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}