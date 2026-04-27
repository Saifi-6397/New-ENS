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
    <div className="bg-[#000] text-white py-32 px-6 md:px-12 lg:px-20 font-sans border-t border-white/5">
     
      {/* HEADING */}
      <div className="text-center mb-24 max-w-4xl mx-auto">
        <h2
          className="text-[42px] md:text-[56px] lg:text-[64px] font-bold tracking-tight leading-tight"
          style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '-2px' }}
        >
          Trusted by <span className="text-[#f97316]">Brands</span>. <br/>
          Proven by <span className="text-[#f97316]">Results</span>.
        </h2>
      </div>
 
      {/* GRID */}
      <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
 
    </div>
  );
}
 
function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);
 
  return (
    <div
      className="group flex flex-col gap-8 cursor-pointer relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        opacity: 0,
        animation: `fadeUp 0.8s ease-out ${index * 0.15}s forwards`
      }}
    >
      {/* Image Container */}
      <div className="relative w-full aspect-[3/4] bg-[#111] overflow-hidden rounded-[32px] border border-white/5 group-hover:border-[#f97316]/30 transition-all duration-500">
        {/* Background Image */}
        <img
          src={project.bgImage}
          alt={project.title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
       
        {/* Dark overlay with grain effect or similar could go here */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-700 ease-in-out ${
            isHovered ? 'opacity-100' : 'opacity-40'
          }`}
        ></div>
 
        {/* Video Overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-700 cubic-bezier(0.19, 1, 0.22, 1) ${
            isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90 translate-y-10'
          }`}
        >
          <div className="w-[90%] rounded-[24px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] border border-white/10">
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
 
        {/* Dynamic Title Overlay for better UX */}
        <div className={`absolute bottom-8 left-8 transition-all duration-500 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
           <p className="text-[#f97316] font-bold text-sm uppercase tracking-widest mb-1">Project 0{project.id}</p>
           <h3 className="text-3xl font-bold text-white leading-none">{project.title}</h3>
        </div>
      </div>
 
      {/* Info Section - Static part */}
      <div className="flex justify-between items-center px-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-white text-xl font-bold group-hover:text-[#f97316] transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-white/40 text-sm font-medium">Click to view project</p>
        </div>
        <div className="flex gap-2">
          {project.tags.slice(0, 1).map(tag => (
            <span
              key={tag}
              className="border border-white/20 text-white/60 px-5 py-1.5 rounded-full text-[12px] font-bold uppercase tracking-widest"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
 
      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}