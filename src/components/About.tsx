import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <div className="pt-20 min-h-screen bg-zenith-black">
            {/* Header Section */}
            <section className="relative py-20 md:py-32 px-6 border-b border-white/5">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-zenith-gold uppercase tracking-[0.2em] text-sm font-bold mb-4"
                    >
                        Who We Are
                    </motion.h1>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-6xl text-white leading-tight max-w-4xl mx-auto"
                    >
                        Architects of the <span className="italic text-zenith-gold">New Maghreb</span>.
                    </motion.h2>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 bg-zenith-stone/30">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <h3 className="font-serif text-3xl text-white">Heritage & Innovation</h3>
                        <div className="w-20 h-1 bg-zenith-gold"></div>
                        <p className="text-gray-400 font-light leading-loose text-lg">
                            Based in the heart of Algiers, Zenith Architects was founded with a bold mission: to honor Algeria's rich architectural history while propelling it into the future.
                        </p>
                        <p className="text-gray-400 font-light leading-loose text-lg">
                            From the intricate geometric patterns of the Casbah to the vast silence of the Sahara, our inspiration is deeply rooted in the land. We combine these timeless elements with cutting-edge engineering and sustainable practices to create spaces that are both culturally significant and radically modern.
                        </p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] w-full bg-zenith-charcoal relative overflow-hidden group shadow-2xl shadow-black/50">
                            <img 
                                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2000&auto=format&fit=crop" 
                                alt="Studio meeting" 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-zenith-black border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-12 text-center md:text-left">
                    <div>
                        <span className="block text-5xl md:text-6xl font-serif text-white mb-2">35+</span>
                        <span className="text-xs uppercase tracking-widest text-zenith-gold">Years of Excellence</span>
                    </div>
                    <div>
                        <span className="block text-5xl md:text-6xl font-serif text-white mb-2">150+</span>
                        <span className="text-xs uppercase tracking-widest text-zenith-gold">Awards Won</span>
                    </div>
                    <div>
                        <span className="block text-5xl md:text-6xl font-serif text-white mb-2">42</span>
                        <span className="text-xs uppercase tracking-widest text-zenith-gold">Cities Transformed</span>
                    </div>
                    <div>
                        <span className="block text-5xl md:text-6xl font-serif text-white mb-2">100%</span>
                        <span className="text-xs uppercase tracking-widest text-zenith-gold">Client Satisfaction</span>
                    </div>
                </div>
            </section>

            {/* Team Section snippet */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-zenith-gold uppercase tracking-[0.2em] text-sm font-bold mb-4">Leadership</h2>
                    <h3 className="font-serif text-4xl text-white">The Visionaries</h3>
                </div>
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                     {[
                        {name: "Amine Benali", role: "Principal Architect", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"},
                        {name: "Leila Hadj", role: "Design Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"},
                        {name: "Karim Saadi", role: "Head of Urban Planning", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"}
                     ].map((member, i) => (
                         <motion.div 
                            key={i}
                            whileHover={{ y: -10 }}
                            className="group"
                         >
                             <div className="aspect-[3/4] overflow-hidden bg-zenith-charcoal mb-6">
                                 <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"/>
                             </div>
                             <h4 className="text-2xl font-serif text-white">{member.name}</h4>
                             <p className="text-zenith-gold text-xs uppercase tracking-widest mt-2">{member.role}</p>
                         </motion.div>
                     ))}
                </div>
            </section>
        </div>
    );
};

export default About;