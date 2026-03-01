import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/content';
import DomeGallery from '../ui/DomeGallery';

const domeImages = portfolioData.map(item => ({
    src: item.image,
    alt: item.title
}));

export const Portfolio: React.FC = () => {
    return (
        <section id="portfolio" className="w-full relative overflow-hidden bg-transparent">
            {/* Header */}
            <div className="text-center pt-24 pb-4 relative z-10">
                <span className="text-[10px] uppercase tracking-[0.5em] font-sans block mb-3" style={{ color: '#D4AF37' }}>
                    Our Visual Gallery
                </span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4"
                    style={{ color: '#F5EEE8' }}
                >
                    Portfolio Highlights
                </motion.h2>
                <div className="w-16 h-[1px] mx-auto" style={{ background: '#D4AF37' }} />
            </div>

            {/* Dome Gallery */}
            <div className="w-screen relative left-1/2 -translate-x-1/2" style={{ height: '60vh', minHeight: '500px' }}>
                <DomeGallery
                    images={domeImages}
                    fit={1}
                    minRadius={600}
                    maxVerticalRotationDeg={0}
                    segments={34}
                    dragDampening={2}
                    grayscale={false}
                    overlayBlurColor="#110009ff"
                    imageBorderRadius="8px"
                    openedImageBorderRadius="8px"
                    openedImageWidth="300px"
                    openedImageHeight="400px"
                />
            </div>

            {/* Hint text */}
            <div className="text-center pb-16 pt-2 relative z-10">
                <p className="text-[10px] uppercase tracking-[0.4em] font-sans" style={{ color: 'rgba(245,238,232,0.3)' }}>
                    ◎ Drag to explore · Click images to expand
                </p>
            </div>
        </section>
    );
};
