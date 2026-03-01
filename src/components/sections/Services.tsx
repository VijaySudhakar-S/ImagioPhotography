import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../../data/content';

export const Services: React.FC = () => {
    return (
        <section id="services" className="w-full relative overflow-hidden bg-transparent">
            <div className="section-container">
                {/* Header */}
                <div className="text-center mb-14">
                    <span className="text-[10px] uppercase tracking-[0.5em] font-sans block mb-3" style={{ color: '#D4AF37' }}>
                        What We Offer
                    </span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4"
                        style={{ color: '#F5EEE8' }}
                    >
                        Bespoke Services
                    </motion.h2>
                    <div className="w-16 h-[1px] mx-auto" style={{ background: '#D4AF37' }} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {servicesData.map((service, i) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group grid grid-cols-1 sm:grid-cols-2 overflow-hidden"
                            style={{ background: '#161012', border: '1px solid rgba(255,255,255,0.04)' }}
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden aspect-square sm:aspect-auto">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 pointer-events-none"
                                    style={{ background: 'linear-gradient(to right, transparent 60%, #161012)' }} />
                            </div>

                            {/* Content */}
                            <div className="p-8 flex flex-col justify-center space-y-4">
                                <h3 className="text-2xl font-serif transition-all duration-300 group-hover:italic"
                                    style={{ color: '#F5EEE8' }}>
                                    {service.title}
                                </h3>
                                <div className="w-10 h-[1px]" style={{ background: 'rgba(212,175,55,0.4)' }} />
                                <p className="text-sm font-sans leading-relaxed" style={{ color: 'rgba(245,238,232,0.5)' }}>
                                    {service.description}
                                </p>
                                <button className="flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] font-sans transition-colors group/btn mt-2"
                                    style={{ color: '#D4AF37' }}>
                                    <span>Enquire Now</span>
                                    <ArrowRight size={12} className="transition-transform group-hover/btn:translate-x-2" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quote Block */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center p-12 max-w-3xl mx-auto"
                    style={{ border: '1px solid rgba(212,175,55,0.12)' }}
                >
                    <p className="font-serif text-xl md:text-2xl italic leading-relaxed" style={{ color: 'rgba(245,238,232,0.7)' }}>
                        "We believe in custom experiences. Every wedding is unique, and so are our packages.
                        Connect with us for a personalized quote that fits your vision."
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
