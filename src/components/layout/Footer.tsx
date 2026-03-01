import React from 'react';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="relative z-10" style={{ background: '#070507', borderTop: '1px solid rgba(212,175,55,0.08)' }}>
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="flex flex-col">
                            <span className="text-3xl font-serif tracking-widest" style={{ color: '#F5EEE8' }}>IMAGIO</span>
                            <span className="text-[9px] uppercase tracking-[0.6em]" style={{ color: '#D4AF37' }}>PHOTOGRAPHY</span>
                        </div>
                        <p className="text-sm font-sans leading-relaxed max-w-sm" style={{ color: 'rgba(245,238,232,0.4)' }}>
                            Capturing the essence of love and tradition across Coimbatore and Karur.
                            Every moment has a story, and every story deserves to be told through a cinematic lens.
                        </p>
                        <div className="flex gap-5">
                            {[Instagram, Facebook, Mail].map((Icon, i) => (
                                <a key={i} href="#"
                                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                    style={{ border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(245,238,232,0.4)' }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.borderColor = '#D4AF37';
                                        e.currentTarget.style.color = '#D4AF37';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                                        e.currentTarget.style.color = 'rgba(245,238,232,0.4)';
                                    }}
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-base font-serif italic mb-6" style={{ color: '#D4AF37' }}>Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Portfolio', 'Services', 'Contact'].map(name => (
                                <li key={name}>
                                    <a href={`#${name.toLowerCase()}`}
                                        className="text-[10px] uppercase tracking-[0.25em] font-sans transition-colors"
                                        style={{ color: 'rgba(245,238,232,0.35)' }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#F5EEE8'}
                                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,238,232,0.35)'}
                                    >
                                        {name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Location */}
                    <div>
                        <h4 className="text-base font-serif italic mb-6" style={{ color: '#D4AF37' }}>Location</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm font-sans" style={{ color: 'rgba(245,238,232,0.4)' }}>
                                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: '#9e0045' }} />
                                <span>Coimbatore & Karur,<br />Tamil Nadu, India</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm font-sans" style={{ color: 'rgba(245,238,232,0.4)' }}>
                                <Phone size={15} style={{ color: '#9e0045' }} />
                                <span>+91 98765 43210</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <p className="text-[9px] uppercase tracking-[0.3em] font-sans" style={{ color: 'rgba(245,238,232,0.25)' }}>
                        &copy; {new Date().getFullYear()} Imagio Photography. All rights reserved.
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.3em] font-sans" style={{ color: 'rgba(245,238,232,0.15)' }}>
                        Crafted with elegance
                    </p>
                </div>
            </div>
        </footer>
    );
};
