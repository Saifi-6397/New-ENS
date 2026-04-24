export default function EnsPortfolio() {
  const topRow = [
    { id: 1, img: "/images/p1.png" },
    { id: 2, img: "/images/p2.png" },
    { id: 3, img: "/images/p3.png", overlay: true },
  ];

  const bottomRow = [
    { id: 4, img: "/images/p4.png", overlay: true },
    { id: 5, img: "/images/p5.png" },
    { id: 6, img: "/images/p6.png" },
  ];

  return (
    <div className="min-h-screen bg-black text-white px-10 py-12 relative overflow-hidden">
      
      {/* LEFT GRADIENT */}
      <div className="absolute left-0 top-0 h-full w-64 bg-gradient-to-r from-orange-600/40 to-transparent blur-2xl"></div>

      {/* RIGHT GRADIENT */}
      <div className="absolute right-0 top-0 h-full w-64 bg-gradient-to-l from-orange-600/40 to-transparent blur-2xl"></div>

      {/* HEADING */}
      <div className="mb-14 relative z-10">
        <h1 className="text-[52px] font-light flex items-center gap-4">
          <span>WE ARE</span>
          <span className="text-orange-500 italic font-serif text-[64px]">
            ens
          </span>
          <span>PROUD</span>
        </h1>
      </div>


      <div className="grid md:grid-cols-3 gap-10 mb-10 mr-20">
        {bottomRow.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>


      {/* TOP ROW (RIGHT SHIFT) */}
      <div className="grid md:grid-cols-3 gap-10  ml-20">
        {topRow.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>

      {/* BOTTOM ROW (LEFT SHIFT) */}


    </div>
  );
}

function Card({ item }) {
  return (
    <div className="relative group overflow-hidden">
      <img
        src={item.img}
        alt=""
        className="w-full h-[420px] object-cover"
      />

      {item.overlay && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="w-32 h-32 bg-white text-black rounded-full flex items-center justify-center text-lg font-medium">
            Link →
          </div>
        </div>
      )}
    </div>
  );
}