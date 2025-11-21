import React from 'react';
import { Ruler, Building2, PenTool, Trees, Lightbulb, Gem } from 'lucide-react';

const SERVICES_FULL = [
    {
        id: '1',
        title: 'Architectural Design',
        description: 'We provide comprehensive design services from initial conceptualization to construction documentation. Our approach blends aesthetic vision with rigorous technical detailing.',
        icon: <Building2 className="w-8 h-8" />,
        features: ['Conceptual Design', '3D Visualization', 'Construction Documents', 'BIM Integration']
    },
    {
        id: '2',
        title: 'Interior Architecture',
        description: 'Crafting immersive interior environments that reflect the building’s external identity while optimizing for human comfort and workflow.',
        icon: <Ruler className="w-8 h-8" />,
        features: ['Space Planning', 'Material Selection', 'Custom Furniture Design', 'Lighting Design']
    },
    {
        id: '3',
        title: 'Urban Planning',
        description: 'Strategic development for large-scale complexes and districts. We analyze social, economic, and environmental data to create thriving communities.',
        icon: <PenTool className="w-8 h-8" />,
        features: ['Master Planning', 'Feasibility Studies', 'Zoning Analysis', 'Urban Regeneration']
    },
    {
        id: '4',
        title: 'Sustainable Design',
        description: 'Integrating eco-conscious technologies to create buildings that breathe. We focus on passive cooling techniques suitable for the North African climate.',
        icon: <Trees className="w-8 h-8" />,
        features: ['LEED Certification', 'Energy Modeling', 'Passive Solar Design', 'Water Conservation']
    },
    {
        id: '5',
        title: 'Restoration & Heritage',
        description: 'Preserving the soul of Algeria. We specialize in the delicate restoration of historical buildings, upgrading them for modern use without losing their character.',
        icon: <Gem className="w-8 h-8" />,
        features: ['Historic Preservation', 'Adaptive Reuse', 'Structural Retrofitting', 'Heritage Consulting']
    },
    {
        id: '6',
        title: 'Consultancy',
        description: 'Expert guidance for developers and investors. We help navigate the complexities of construction regulations and design strategy.',
        icon: <Lightbulb className="w-8 h-8" />,
        features: ['Project Management', 'Cost Estimation', 'Site Analysis', 'Design Review']
    }
];

const Services: React.FC = () => {
    return (
        <div className="pt-20 min-h-screen bg-zenith-stone">
             <section className="py-20 md:py-32 px-6 bg-zenith-black relative overflow-hidden">
                 {/* Abstract background elements */}
                 <div className="absolute top-0 right-0 w-1/2 h-full bg-zenith-stone/10 skew-x-12" />
                 
                <div className="max-w-7xl mx-auto relative z-10">
                    <h1 className="text-zenith-gold uppercase tracking-[0.2em] text-sm font-bold mb-4">What We Do</h1>
                    <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight max-w-4xl">
                        Comprehensive Design <br/> Solutions.
                    </h2>
                </div>
            </section>

            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES_FULL.map((service) => (
                        <div key={service.id} className="group bg-zenith-charcoal p-8 md:p-12 hover:bg-zenith-black transition-all duration-500 border border-white/5 hover:border-zenith-gold/30 flex flex-col h-full">
                            <div className="w-16 h-16 bg-zenith-stone rounded-full flex items-center justify-center text-zenith-gold mb-8 group-hover:bg-zenith-gold group-hover:text-black transition-colors duration-500">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-4 group-hover:translate-x-2 transition-transform duration-300">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed font-light mb-8 flex-grow">
                                {service.description}
                            </p>
                            
                            <ul className="space-y-3 border-t border-white/10 pt-6">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-xs uppercase tracking-wider text-gray-500 group-hover:text-gray-300">
                                        <span className="w-1 h-1 bg-zenith-gold rounded-full mr-3" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Services;