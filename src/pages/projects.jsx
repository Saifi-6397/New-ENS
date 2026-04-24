export default function MoreProjects() {
  const images = [
    "/images/b1.png",
    "/images/b2.png",
    "/images/b3.png",
    "/images/b4.png",
    "/images/b5.png",
    "/images/b6.png",
  ];

  return (
    <div className="bg-black text-white py-16 px-10 relative overflow-hidden">
      
      {/* RIGHT GRADIENT */}
      <div className="absolute right-0 top-0 h-full w-72 bg-gradient-to-l from-orange-600/40 to-transparent blur-2xl"></div>

      <div className="flex items-center justify-between">
        
        {/* LEFT TEXT */}
        <h1 className="text-5xl font-light">(243)</h1>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col items-end gap-6 w-[60%]">
          
          {/* TITLE */}
          <div className="text-4xl font-light flex items-center gap-4">
            MORE PROJECT
            <span className="text-5xl">←</span>
          </div>

          {/* SCROLLING BANNER */}
          <div className="w-full overflow-hidden">
            <div className="flex gap-4 animate-scroll">
              
              {/* DOUBLE MAP for infinite effect */}
              {[...images, ...images].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className="w-[180px] h-[100px] object-cover rounded-md flex-shrink-0"
                />
              ))}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}