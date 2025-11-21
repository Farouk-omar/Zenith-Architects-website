import React from 'react';
import Hero from './Hero';
import { PROJECTS } from '../constants';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Gem, Ruler, Compass, Sun } from 'lucide-react';

const HomePage: React.FC = () => {
    return (
        <>
            <Hero />
            
            {/* Section 2: Philosophy / Intro */}
            <section className="py-24 px-6 bg-zenith-black relative overflow-hidden">
                {/* Decorative Line */}
                <div className="absolute left-1/2 top-0 w-[1px] h-32 bg-gradient-to-b from-transparent to-zenith-gold/50 transform -translate-x-1/2" />
                
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-zenith-gold uppercase tracking-[0.3em] text-xs font-bold"
                    >
                        Our Philosophy
                    </motion.span>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="font-serif text-3xl md:text-5xl text-white mt-6 leading-tight"
                    >
                        Bridging <span className="italic text-zenith-gold">Heritage</span> & <span className="italic text-zenith-gold">Horizon</span>.
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-gray-400 mt-8 text-lg font-light leading-relaxed max-w-3xl mx-auto"
                    >
                        Zenith Architects stands at the intersection of Algeria's rich architectural legacy and its futuristic ambitions. We do not just build structures; we craft environments that respect the Casbah's intricate privacy, the Sahara's resilience, and the Mediterranean's openness.
                    </motion.p>
                </div>
            </section>

            {/* Section 3: Featured Work (Carousel style) */}
            <section className="py-24 bg-zenith-stone/50 border-y border-white/5">
                <div className="px-6 max-w-7xl mx-auto mb-12 flex justify-between items-end">
                    <div>
                        <h3 className="text-white font-serif text-3xl md:text-4xl">Signature Projects</h3>
                        <div className="h-1 w-20 bg-zenith-gold mt-4" />
                    </div>
                    <Link to="/projects" className="hidden md:flex items-center gap-2 text-zenith-gold hover:text-white transition-colors text-sm uppercase tracking-widest">
                        View All Works <ArrowRight size={16} />
                    </Link>
                </div>

                {/* Horizontal Scroll Container */}
                <div className="overflow-x-auto pb-8 hide-scrollbar">
                    <div className="flex gap-6 px-6 w-max mx-auto md:mx-0">
                        {PROJECTS.slice(0, 4).map((project, idx) => (
                            <motion.div 
                                key={project.id}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                className="group relative w-[85vw] md:w-[600px] aspect-[16/9] overflow-hidden cursor-pointer"
                            >
                                <Link to="/projects">
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-zenith-black via-zenith-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                                    
                                    <div className="absolute bottom-0 left-0 p-8 w-full">
                                        <span className="text-zenith-gold text-xs uppercase tracking-widest mb-2 block">{project.category} • {project.location}</span>
                                        <h4 className="text-3xl font-serif text-white group-hover:text-zenith-gold transition-colors">{project.title}</h4>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
                <div className="text-center mt-6 md:hidden">
                     <Link to="/projects" className="inline-flex items-center gap-2 text-zenith-gold hover:text-white transition-colors text-xs uppercase tracking-widest">
                        View All Works <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* Section 4: The Algerian Context (Inclusivity) */}
            <section className="py-32 px-6 bg-zenith-black relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative order-2 lg:order-1">
                        <div className="absolute -top-4 -left-4 w-full h-full border border-zenith-gold/30" />
                        <img 
                            src="https://images.unsplash.com/photo-1762088421135-2d5ea7b016b4?q=80&w=1500&auto=format&fit=crop" 
                            alt="Islamic Geometric Pattern Detail" 
                            loading="lazy"
                            className="w-full aspect-[4/3] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </div>
                    
                    <div className="order-1 lg:order-2 space-y-8">
                        <div className="flex items-center gap-4 text-zenith-gold">
                            <Compass size={24} strokeWidth={1} />
                            <span className="uppercase tracking-[0.2em] text-xs font-bold">Local Context</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
                            Designed for <br />
                            <span className="text-zenith-gold italic">Our Climate</span>.
                        </h2>
                        <p className="text-gray-400 font-light leading-loose">
                            We understand that architecture in Algeria is a dialogue with the elements. From the humid coast of Algiers to the arid heat of the Sahara, our designs utilize passive cooling, mashrabiya shading, and locally sourced stone to create sustainable, comfortable, and culturally resonant spaces.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-8 pt-4">
                            <div className="space-y-2">
                                <Sun className="text-zenith-gold w-6 h-6" />
                                <h4 className="text-white font-serif">Passive Cooling</h4>
                                <p className="text-xs text-gray-500">Natural ventilation & thermal mass</p>
                            </div>
                            <div className="space-y-2">
                                <Gem className="text-zenith-gold w-6 h-6" />
                                <h4 className="text-white font-serif">Local Materials</h4>
                                <p className="text-xs text-gray-500">Limestone, Marble & Earth</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 5: Services Brief */}
            <section className="py-24 bg-zenith-charcoal">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-zenith-gold uppercase tracking-[0.3em] text-xs font-bold">Expertise</span>
                        <h2 className="font-serif text-3xl md:text-4xl text-white mt-4">Our Capabilities</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
                        {[
                            { icon: <Building2 size={32} />, title: "Architecture", desc: "From residential villas to commercial high-rises." },
                            { icon: <Ruler size={32} />, title: "Interior Design", desc: "Bespoke environments that elevate the human experience." },
                            { icon: <Gem size={32} />, title: "Restoration", desc: "Preserving Algeria's historical architectural treasures." }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-zenith-charcoal p-10 hover:bg-zenith-stone transition-colors duration-300 group text-center">
                                <div className="text-zenith-gold mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                <h3 className="text-xl font-serif text-white mb-3">{item.title}</h3>
                                <p className="text-gray-400 font-light text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="text-center mt-12">
                         <Link to="/services" className="px-8 py-3 border border-zenith-gold text-zenith-gold hover:bg-zenith-gold hover:text-black transition-all duration-300 uppercase text-xs tracking-widest">
                            Explore All Services
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;