import React from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
    return (
        <section id="contact" className="w-full relative overflow-hidden bg-transparent">
            <div className="section-container">
                {/* Header */}
                <div className="text-center mb-14">
                    <span className="text-[10px] uppercase tracking-[0.5em] font-sans block mb-3" style={{ color: '#D4AF37' }}>
                        Contact Us
                    </span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4"
                        style={{ color: '#F5EEE8' }}
                    >
                        Get in Touch
                    </motion.h2>
                    <div className="w-16 h-[1px] mx-auto" style={{ background: '#D4AF37' }} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Info */}
                    <div className="space-y-12">
                        <div className="space-y-5">
                            <h3 className="text-2xl md:text-3xl font-serif italic" style={{ color: '#F5EEE8' }}>
                                Let's start your story.
                            </h3>
                            <p className="font-sans text-sm leading-relaxed max-w-md" style={{ color: 'rgba(245,238,232,0.5)' }}>
                                Whether you're planning a grand wedding in Coimbatore or an intimate ceremony in Karur,
                                we'd love to hear from you and capture your most cherished moments.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                            <div className="space-y-4">
                                <h4 className="text-[10px] uppercase tracking-[0.3em] font-sans font-semibold" style={{ color: '#D4AF37' }}>
                                    Location
                                </h4>
                                <div className="flex items-start gap-3 text-sm font-sans" style={{ color: 'rgba(245,238,232,0.5)' }}>
                                    <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: '#9e0045' }} />
                                    <span>Coimbatore & Karur,<br />Tamil Nadu, India</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h4 className="text-[10px] uppercase tracking-[0.3em] font-sans font-semibold" style={{ color: '#D4AF37' }}>
                                    Quick Chat
                                </h4>
                                <div className="flex flex-col gap-3">
                                    {[
                                        { Icon: Phone, text: '+91 98765 43210' },
                                        { Icon: Mail, text: 'hello@ImagioPhotography.com' },
                                    ].map(({ Icon, text }) => (
                                        <a key={text} href="#" className="flex items-center gap-3 text-sm font-sans transition-colors hover:opacity-100"
                                            style={{ color: 'rgba(245,238,232,0.5)' }}>
                                            <Icon size={15} style={{ color: '#9e0045' }} />
                                            <span>{text}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div>
                            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                                <button className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-sans px-8 py-4 transition-all duration-300 hover:scale-105"
                                    style={{ background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.3)', color: '#25D166' }}>
                                    <MessageCircle size={16} />
                                    <span>WhatsApp Inquiry</span>
                                </button>
                            </a>
                        </div>
                    </div>

                    {/* Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        onSubmit={e => e.preventDefault()}
                        className="space-y-6 p-10"
                        style={{ background: '#161012', border: '1px solid rgba(255,255,255,0.05)' }}
                    >
                        {[
                            { label: 'Full Name', type: 'text', placeholder: 'Your full name' },
                            { label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                        ].map(({ label, type, placeholder }) => (
                            <div key={label} className="space-y-2">
                                <label className="text-[9px] uppercase tracking-widest block" style={{ color: 'rgba(245,238,232,0.4)' }}>
                                    {label}
                                </label>
                                <input
                                    type={type}
                                    placeholder={placeholder}
                                    className="w-full bg-transparent py-3 text-sm font-sans outline-none transition-colors placeholder-white/20"
                                    style={{
                                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                                        color: '#F5EEE8',
                                    }}
                                    onFocus={e => e.currentTarget.style.borderBottomColor = '#9e0045'}
                                    onBlur={e => e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.08)'}
                                />
                            </div>
                        ))}

                        <div className="space-y-2">
                            <label className="text-[9px] uppercase tracking-widest block" style={{ color: 'rgba(245,238,232,0.4)' }}>
                                Service
                            </label>
                            <select
                                className="w-full bg-transparent py-3 text-sm font-sans outline-none"
                                style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'rgba(245,238,232,0.6)' }}
                            >
                                <option style={{ background: '#161012' }}>Wedding Photography</option>
                                <option style={{ background: '#161012' }}>Pre-Wedding Shoot</option>
                                <option style={{ background: '#161012' }}>Engagement Session</option>
                                <option style={{ background: '#161012' }}>Bridal Portrait</option>
                                <option style={{ background: '#161012' }}>Other</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[9px] uppercase tracking-widest block" style={{ color: 'rgba(245,238,232,0.4)' }}>
                                Message
                            </label>
                            <textarea
                                rows={4}
                                placeholder="Tell us about your event..."
                                className="w-full bg-transparent py-3 text-sm font-sans outline-none resize-none placeholder-white/20"
                                style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#F5EEE8' }}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full premium-button flex items-center justify-center gap-3"
                        >
                            <span>Send Inquiry</span>
                            <Send size={12} />
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};
