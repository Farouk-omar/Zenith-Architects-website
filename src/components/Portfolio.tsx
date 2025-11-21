import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const categories = ['All', 'Residential', 'Commercial', 'Cultural', 'Interior'];

const Portfolio: React.FC = () => {
    const [activeCat, setActiveCat] = useState('All');

    const filteredProjects = PROJECTS.filter(
        (project) => activeCat === 'All' || project.category === activeCat
    );

    return (
        <div className="pt-20 min-h-screen bg-zenith-black">
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div>
                            <h2 className="text-zenith-gold uppercase tracking-[0.2em] text-sm font-bold mb-4">Our Work</h2>
                            <h3 className="font-serif text-4xl md:text-6xl text-white">Selected Projects</h3>
                        </div>
                        
                        {/* Filters */}
                        <div className="flex flex-wrap gap-6">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCat(cat)}
                                    className={`text-sm uppercase tracking-widest transition-all duration-300 pb-1 border-b-2 ${
                                        activeCat === cat 
                                        ? 'text-zenith-gold border-zenith-gold' 
                                        : 'text-gray-500 border-transparent hover:text-white hover:border-white/20'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode='wait'>
                            {filteredProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    className="group cursor-pointer"
                                >
                                    <div className="relative aspect-[3/4] overflow-hidden bg-zenith-stone">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" />
                                        <img 
                                            src={project.image} 
                                            alt={project.title} 
                                            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                                        />
                                        {/* Overlay Info */}
                                        <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                                            <span className="text-zenith-gold text-xs uppercase tracking-widest mb-2">{project.location}</span>
                                            <div className="flex justify-between items-end border-t border-white/20 pt-4">
                                                <h4 className="text-white font-serif text-2xl">{project.title}</h4>
                                                <div className="p-2 bg-white text-black rounded-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                                    <ArrowUpRight size={20} />
                                                </div>
                                            </div>
                                            <p className="text-gray-300 text-sm mt-4 font-light line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">{project.description}</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex justify-between items-center">
                                        <div>
                                            <span className="block text-white font-medium font-serif text-lg">{project.title}</span>
                                            <span className="text-zenith-gold/70 text-xs uppercase tracking-widest">{project.category}</span>
                                        </div>
                                        <span className="text-gray-600 text-sm font-mono">{project.year}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Portfolio;