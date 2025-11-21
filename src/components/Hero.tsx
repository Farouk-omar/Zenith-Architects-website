import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDES = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
        subtitle: "Algiers • Oran • Constantine",
        title: "Elegance Set in Stone",
        description: "Redefining the Algerian skyline with a fusion of heritage and avant-garde design."
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1760622730216-1ddd1d6eb9f1?q=80&w=2000&auto=format&fit=crop",
        subtitle: "The Sahara Collection",
        title: "Harmony with Nature",
        description: "Sustainable luxury resorts that breathe with the desert winds of Timimoun."
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
        subtitle: "Modern Living",
        title: "The New Casbah",
        description: "Contemporary villas inspired by the geometric purity of Moorish architecture."
    }
];

const Hero: React.FC = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % SLIDES.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-zenith-black">
            {/* Background Slider */}
            <AnimatePresence mode='popLayout'>
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full z-0 bg-zenith-black"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black z-10" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zenith-gold/10 via-transparent to-transparent z-10 mix-blend-overlay" />
                    <img 
                        src={SLIDES[current].image}
                        alt={SLIDES[current].title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-20 text-center px-6 max-w-6xl mx-auto mt-12">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col items-center gap-6"
                    >
                        <span className="text-zenith-gold tracking-[0.4em] text-xs md:text-sm uppercase font-sans border-b border-zenith-gold/40 pb-3">
                            {SLIDES[current].subtitle}
                        </span>
                        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-none drop-shadow-2xl">
                            {SLIDES[current].title.split(' ').map((word, i) => (
                                <span key={i} className={i === 1 || i === 2 ? "italic font-light text-zenith-gold/90" : ""}>
                                    {word}{' '}
                                </span>
                            ))}
                        </h1>
                        <p className="max-w-2xl text-gray-200 text-sm md:text-lg font-light tracking-wide leading-relaxed mt-4 drop-shadow-md">
                            {SLIDES[current].description}
                        </p>
                    </motion.div>
                </AnimatePresence>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="flex flex-col md:flex-row gap-6 mt-12 justify-center items-center"
                >
                    <Link
                        to="/projects"
                        className="group relative px-10 py-4 bg-zenith-gold/90 hover:bg-zenith-gold text-zenith-black transition-all duration-500 overflow-hidden"
                    >
                        <span className="relative z-10 uppercase text-xs tracking-[0.2em] font-bold">Explore Works</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    </Link>
                    <Link
                        to="/contact"
                        className="group px-10 py-4 border border-white/30 hover:border-zenith-gold text-white hover:text-zenith-gold transition-all duration-500 uppercase text-xs tracking-[0.2em] font-bold"
                    >
                        Start Project
                    </Link>
                </motion.div>
            </div>

            {/* Progress Indicators */}
            <div className="absolute bottom-12 right-12 z-30 flex gap-4">
                {SLIDES.map((_, idx) => (
                    <button 
                        key={idx} 
                        onClick={() => setCurrent(idx)}
                        className={`h-[2px] transition-all duration-500 ${idx === current ? 'w-16 bg-zenith-gold' : 'w-8 bg-white/20 hover:bg-white/50'}`}
                    />
                ))}
            </div>

            {/* Scroll Indicator */}
            <motion.div 
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/40"
                animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <ArrowDown size={20} strokeWidth={1} />
            </motion.div>
        </section>
    );
};

export default Hero;