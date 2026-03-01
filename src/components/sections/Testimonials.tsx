import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonialsData } from '../../data/content';

export const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="relative overflow-hidden w-full bg-transparent">
            {/* Big BG Quote Mark */}
            <div className="absolute top-0 right-0 pointer-events-none opacity-[0.03]">
                <Quote size={360} style={{ color: '#D4AF37' }} className="-rotate-12 translate-x-1/3 -translate-y-1/3" />
            </div>

            <div className="section-container relative z-10">
                {/* Header */}
                <div className="text-center mb-14 relative z-10">
                    <span className="text-[10px] uppercase tracking-[0.5em] font-sans block mb-3" style={{ color: '#D4AF37' }}>
                        Testimonials
                    </span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4"
                        style={{ color: '#F5EEE8' }}
                    >
                        Client Kind Words
                    </motion.h2>
                    <div className="w-16 h-[1px] mx-auto" style={{ background: '#D4AF37' }} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    {testimonialsData.map((t, i) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group p-10 flex flex-col items-center text-center space-y-6 transition-all duration-300"
                            style={{
                                background: '#1E1518',
                                border: '1px solid rgba(255,255,255,0.04)',
                                borderBottom: '2px solid transparent',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.borderBottomColor = '#D4AF37')}
                            onMouseLeave={e => (e.currentTarget.style.borderBottomColor = 'transparent')}
                        >
                            <Quote size={22} style={{ color: '#D4AF37' }} />
                            <p className="font-sans italic leading-relaxed text-sm" style={{ color: 'rgba(245,238,232,0.55)' }}>
                                "{t.content}"
                            </p>
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px', width: '100%' }}>
                                <h4 className="font-serif text-lg" style={{ color: '#F5EEE8' }}>{t.name}</h4>
                                <p className="text-[9px] uppercase tracking-widest mt-1" style={{ color: '#D4AF37' }}>{t.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
