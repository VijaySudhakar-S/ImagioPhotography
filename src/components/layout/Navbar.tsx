import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const cn = (...c: string[]) => c.filter(Boolean).join(' ');

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const leftLinks = [{ name: 'Home', href: '#home' }, { name: 'About', href: '#about' }, { name: 'Portfolio', href: '#portfolio' }];
    const rightLinks = [{ name: 'Services', href: '#services' }, { name: 'Testimonials', href: '#testimonials' }, { name: 'Contact', href: '#contact' }];

    const linkStyle = "text-[10px] uppercase tracking-[0.3em] font-sans font-medium transition-all duration-300 hover:text-brand-gold";

    return (
        <nav className={cn(
            "fixed top-0 left-0 w-full z-50 transition-all duration-700",
            isScrolled ? "py-3" : "py-6"
        )}>
            <div className="max-w-7xl mx-auto px-6">
                <div className={cn(
                    "relative flex items-center justify-between transition-all duration-700 rounded-full px-8 py-3",
                    isScrolled
                        ? "bg-[#0C0A0B]/90 backdrop-blur-xl shadow-[0_4px_40px_rgba(0,0,0,0.8)]"
                        : "bg-transparent"
                )}>

                    {/* Desktop Left Links */}
                    <div className="hidden md:flex flex-1 items-center space-x-10">
                        {leftLinks.map(l => (
                            <a key={l.name} href={l.href} className={cn(linkStyle, "text-brand-cream/60")}>
                                {l.name}
                            </a>
                        ))}
                    </div>

                    {/* Logo */}
                    <a href="#home" className="flex flex-col items-center flex-none px-6">
                        <span className="text-2xl md:text-3xl font-serif tracking-[0.25em] text-brand-cream transition-all duration-500">
                            IMAGIO
                        </span>
                        <span className="text-[8px] uppercase tracking-[0.6em] text-brand-gold">
                            PHOTOGRAPHY
                        </span>
                    </a>

                    {/* Desktop Right Links */}
                    <div className="hidden md:flex flex-1 items-center justify-end space-x-10">
                        {rightLinks.map(l => (
                            <a key={l.name} href={l.href} className={cn(linkStyle, "text-brand-cream/60")}>
                                {l.name}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Toggle */}
                    <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen
                            ? <X className="text-brand-cream" size={20} />
                            : <Menu className="text-brand-cream" size={20} />
                        }
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#0C0A0B]/98 backdrop-blur-2xl z-[100] flex flex-col justify-center items-center"
                    >
                        {/* Close button in overlay */}
                        <button
                            className="absolute top-8 right-8 p-3 text-brand-cream hover:text-brand-gold transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <X size={32} />
                        </button>

                        <div className="flex flex-col items-center space-y-10">
                            {[...leftLinks, ...rightLinks].map((l, i) => (
                                <motion.a
                                    key={l.name}
                                    href={l.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-3xl font-serif text-brand-cream uppercase tracking-widest hover:text-brand-gold transition-colors"
                                >
                                    {l.name}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
