import React from 'react';
import { COMPANY_DETAILS } from '../constants';
import { Pyramid, Facebook, Github, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact: React.FC = () => {
    return (
        <footer className="bg-zenith-black pt-24 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-zenith-gold uppercase tracking-[0.2em] text-sm font-bold mb-2">Contact Us</h2>
                            <h3 className="font-serif text-4xl md:text-5xl text-white leading-tight">
                                Begin Your <br /> Vision.
                            </h3>
                        </div>
                        <p className="text-gray-400 max-w-md font-light">
                            Located in the prestigious district of Hydra, we welcome clients to discuss their aspirations over a cup of traditional tea.
                        </p>
                        
                        <div className="space-y-6 pt-8">
                            <div className="flex gap-4">
                                <div className="mt-1 text-zenith-gold"><MapPin size={20} /></div>
                                <div className="flex flex-col">
                                    <span className="text-xs uppercase text-gray-500 tracking-widest mb-1">Studio</span>
                                    <p className="text-white font-serif text-lg">{COMPANY_DETAILS.address}</p>
                                </div>
                            </div>
                            <div className="flex flex-col pl-9">
                                <span className="text-xs uppercase text-gray-500 tracking-widest mb-1">Email</span>
                                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-white font-serif text-lg hover:text-zenith-gold transition-colors">{COMPANY_DETAILS.email}</a>
                            </div>
                            <div className="flex flex-col pl-9">
                                <span className="text-xs uppercase text-gray-500 tracking-widest mb-1">Phone</span>
                                <p className="text-white font-serif text-lg">{COMPANY_DETAILS.phone}</p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-zenith-charcoal p-8 md:p-12 border border-white/5 relative overflow-hidden">
                        {/* Decorative shimmer */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-zenith-gold/5 rounded-full blur-3xl" />
                        
                        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                            <h4 className="text-white font-serif text-xl mb-6">Send an Inquiry</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase text-zenith-gold tracking-widest">Name</label>
                                    <input type="text" className="w-full bg-zenith-black border border-white/10 text-white p-3 focus:border-zenith-gold outline-none transition-colors" placeholder="Full Name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase text-zenith-gold tracking-widest">Email</label>
                                    <input type="email" className="w-full bg-zenith-black border border-white/10 text-white p-3 focus:border-zenith-gold outline-none transition-colors" placeholder="email@address.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase text-zenith-gold tracking-widest">Subject</label>
                                <select className="w-full bg-zenith-black border border-white/10 text-white p-3 focus:border-zenith-gold outline-none transition-colors appearance-none">
                                    <option>Residential Inquiry</option>
                                    <option>Commercial Project</option>
                                    <option>Restoration Project</option>
                                    <option>Careers</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase text-zenith-gold tracking-widest">Message</label>
                                <textarea rows={4} className="w-full bg-zenith-black border border-white/10 text-white p-3 focus:border-zenith-gold outline-none transition-colors" placeholder="Tell us about your project..." />
                            </div>
                            <button className="w-full py-4 bg-zenith-gold text-zenith-black font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 mt-4">
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5 py-8 bg-black">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2 opacity-80">
                        <Pyramid className="text-zenith-gold w-5 h-5" />
                        <span className="font-serif text-white font-bold text-lg">ZENITH</span>
                    </div>
                    <p className="text-gray-600 text-xs">© 2025 Zenith Architects Algeria by CR8.CLICK , All Rights Reserved.</p>
                    <div className="flex space-x-6">
                        <a href="https://www.facebook.com/cr8.click" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-zenith-gold transition-colors"><Facebook size={20} /></a>
                        <a href="https://github.com/Farouk-omar" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-zenith-gold transition-colors"><Github size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Contact;