import React from 'react';
import { motion } from 'framer-motion';

const SectionLabel: React.FC<{ label: string }> = ({ label }) => (
    <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-[10px] uppercase tracking-[0.5em] font-sans block mb-3"
        style={{ color: '#D4AF37' }}
    >
        {label}
    </motion.span>
);

const SectionHeading: React.FC<{ title: string; light?: boolean }> = ({ title, light }) => (
    <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl lg:text-6xl font-serif mb-5"
        style={{ color: light ? '#F5EEE8' : '#F5EEE8' }}
    >
        {title}
    </motion.h2>
);

const GoldLine: React.FC<{ center?: boolean }> = ({ center }) => (
    <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
        className={`h-[1px] w-20 mb-12 origin-left ${center ? 'mx-auto' : ''}`}
        style={{ background: '#D4AF37' }}
    />
);

export const About: React.FC = () => {
    return (
        <section id="about" className="relative overflow-hidden w-full bg-transparent">
            <div className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image */}
                    <div className="relative order-1">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.93 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="relative z-10 aspect-[1/1] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.7)]"
                        >
                            <img
                                src="6.webp"
                                alt="Imagio Photography"
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                            {/* Rose vignette overlay */}
                            <div className="absolute inset-0 pointer-events-none"
                                style={{ background: 'linear-gradient(to top, rgba(158,0,69,0.3) 0%, transparent 60%)' }} />
                        </motion.div>
                        {/* Gold border accent */}
                        <div className="absolute -top-4 -right-4 w-full h-full z-0 pointer-events-none"
                            style={{ border: '1px solid rgba(212,175,55,0.15)' }} />
                    </div>

                    {/* Content */}
                    <div className="order-2 space-y-6">
                        <div>
                            <SectionLabel label="About Imagio Photography" />
                            <SectionHeading title="A Legacy of Moments" />
                            <GoldLine />
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="space-y-5 font-sans leading-relaxed text-sm"
                            style={{ color: 'rgba(245,238,232,0.6)' }}
                        >
                            <p>
                                Started with a passion for freezing emotions in time,{' '}
                                <span className="font-serif italic" style={{ color: '#D4AF37' }}>Imagio Photography</span>{' '}
                                has become a trusted name for luxury wedding documentation in Coimbatore and Karur.
                            </p>
                            <p>
                                We believe that wedding photography is more than just clicking pictures — it's about capturing the nervous
                                excitement, tearful glances, and the unbridled joy that marks the beginning of a new chapter.
                            </p>
                            <p>
                                Our style is cinematic yet minimal, focusing on the raw authenticity of emotions blended with a premium
                                aesthetic that makes your memories look like a piece of art.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-2 gap-8 pt-8"
                            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
                        >
                            {[['10+', 'Years of Experience'], ['500+', 'Weddings Captured']].map(([num, label]) => (
                                <div key={label} className="space-y-1">
                                    <h4 className="text-4xl font-serif" style={{ color: '#D4AF37' }}>{num}</h4>
                                    <p className="text-[10px] uppercase tracking-widest" style={{ color: 'rgba(245,238,232,0.4)' }}>{label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
