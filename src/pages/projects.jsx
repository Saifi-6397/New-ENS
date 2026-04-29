import React, { useState, useEffect, useRef } from 'react';
import aurelia from '../assets/projects/aurelia.jpg';
import BrewForYou from '../assets/projects/BrewForYou.jpg';
import consolidated from '../assets/projects/consolidated.jpg';
import Cureveda from '../assets/projects/Cureveda.jpg';
import Dermalogoica from '../assets/projects/Dermalogica.jpg';
import Earthcleansec from '../assets/projects/Earth-cleanse.jpg';
import earthclean from '../assets/projects/earthclean.jpg';
import elitty from '../assets/projects/elitty.jpg';
import elleven from '../assets/projects/elleven.jpg';
import herbspro from '../assets/projects/Herbspro.jpg';
import horlicks from '../assets/projects/horlicks.jpg';
import imagine from '../assets/projects/imagine.jpg';
import lakme from '../assets/projects/lakme-salon.jpg';
import iplanet from '../assets/projects/iplanet.jpg';
import layers from '../assets/projects/Layers.jpg';
import liquid from '../assets/projects/Liquid.jpg';
import louis from '../assets/projects/Louis.jpg';
import mapple from '../assets/projects/maple.jpg';
import mybrickhouse from '../assets/projects/mybrickhouse.jpg';
import namya from '../assets/projects/Namyaa.jpg';
import natureswayalive from '../assets/projects/natureswayalive.jpg';
import neuherbs from '../assets/projects/neuherbs.jpg';
import nutraj from '../assets/projects/Nutraj.jpg';
import olly from '../assets/projects/Olly.jpg';
import opt from '../assets/projects/opt.jpg';
import sohm from '../assets/projects/SOHM.jpg';
import soundspace from '../assets/projects/Soundscape.jpg';
import sukoshi from '../assets/projects/sukoshi.jpg';
import sunova from '../assets/projects/Sunova.jpg';
import tekne from '../assets/projects/Tekne.jpg';
import vastrado from '../assets/projects/Vastrado.jpg';
import vertera from '../assets/projects/Vertera.jpg';
import wforwomen from '../assets/projects/W-for-women.jpg';
import swah from '../assets/projects/swah.jpg';
import winelovers from '../assets/projects/wine-lovers.jpg';
import wishful from '../assets/projects/wishful.jpg';
import optimum from '../assets/projects/Optimum-nutrition.jpg';




export default function MoreProjects() {
    const [count, setCount] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const sectionRef = useRef(null);
    const hasAnimated = useRef(false);

       const images = [
        aurelia,
        BrewForYou,
        consolidated,
        Cureveda,
        Dermalogoica,
        Earthcleansec,
        earthclean,
        elitty,
        elleven,
        herbspro,
        horlicks,
        imagine,
        lakme,
        iplanet,
        layers,
        liquid,
        louis,
        mapple,
        mybrickhouse,
        namya,
        natureswayalive,
        neuherbs,
        nutraj,
        olly,
        opt,
        sohm,
        soundspace,
        sukoshi,
        sunova,
        tekne,
        vastrado,
        vertera,
        wforwomen,
        swah,
        winelovers,
        wishful,
        optimum
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    const target = 243;
                    const duration = 3000; // ms
                    const start = performance.now();

                    const animate = (now) => {
                        const elapsed = now - start;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease-out effect
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.floor(eased * target));
                        if (progress < 1) requestAnimationFrame(animate);
                    };

                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={sectionRef} className="bg-black text-white py-16 px-10 relative overflow-hidden">

            {/* RIGHT GRADIENT */}
            <div className="absolute right-0 top-0 h-full w-72 bg-gradient-to-l from-orange-600/40 to-transparent blur-2xl"></div>

            <div className="flex items-center justify-between">

                {/* LEFT TEXT — animated count */}
                <h3 className="text-3xl font-bold" style={{ fontFamily: "'Darker Grotesque', sans-serif" }}>({count}) Completed Projects</h3>

                {/* RIGHT CONTENT */}
                <div className="flex flex-col items-end gap-6 w-[50%]">

                    <div className="text-4xl font-bold flex items-center gap-4" style={{ fontFamily: "'Darker Grotesque', sans-serif" }}>
                        MORE PROJECT
                        <span className="text-5xl">←</span>
                    </div>

                    {/* SCROLLING BANNER — pause on hover */}
                    <div
                        className="w-full overflow-hidden"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div
                            className="flex gap-4 animate-scroll"
                            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                        >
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