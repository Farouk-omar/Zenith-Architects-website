import React, { useState, useEffect } from 'react';
import { Menu, X, Pyramid } from 'lucide-react';
import { NAVIGATION } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const isHome = location.pathname === '/';

    return (
        <nav 
            className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
                scrolled || !isHome ? 'bg-zenith-black/95 backdrop-blur-md py-4 border-b border-zenith-gold/10' : 'bg-transparent py-6'
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="relative w-10 h-10 flex items-center justify-center border border-zenith-gold rounded-sm transition-transform duration-500 group-hover:rotate-45 bg-zenith-black">
                        <Pyramid className="text-zenith-gold w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-serif text-2xl font-bold text-white tracking-widest leading-none">ZENITH</span>
                        <span className="text-[10px] text-zenith-gold tracking-[0.3em] uppercase">Architects</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center">
                    {NAVIGATION.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link 
                                key={item.label}
                                to={item.href} 
                                className={`text-sm uppercase tracking-widest transition-colors duration-300 relative group overflow-hidden ${isActive ? 'text-zenith-gold' : 'text-gray-300 hover:text-zenith-gold'}`}
                            >
                                {item.label}
                                <span className={`absolute bottom-0 left-0 h-[1px] bg-zenith-gold transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                            </Link>
                        )
                    })}
                    <Link 
                        to="/contact" 
                        className="px-6 py-2 border border-zenith-gold/30 text-zenith-gold text-xs uppercase tracking-widest hover:bg-zenith-gold hover:text-zenith-black transition-all duration-300"
                    >
                        Inquire
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden text-white hover:text-zenith-gold transition-colors z-50 relative"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 bg-zenith-black/98 backdrop-blur-xl z-40 md:hidden flex flex-col items-center justify-center space-y-8"
                    >
                        {NAVIGATION.map((item) => (
                            <Link 
                                key={item.label}
                                to={item.href} 
                                className="text-2xl font-serif text-white hover:text-zenith-gold transition-colors tracking-widest"
                            >
                                {item.label}
                            </Link>
                        ))}
                        
                        <div className="pt-12 border-t border-white/10 w-1/2 flex justify-center">
                             <Link to="/contact" className="text-zenith-gold uppercase tracking-widest text-sm border border-zenith-gold px-8 py-3">
                                Start a Project
                             </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;