import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const heroImages1 = ['hero/1.webp', 'hero/2.webp', 'hero/3.webp', 'hero/4.webp'];

export const Hero: React.FC = () => {
    const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });
    const [imgIdx, setImgIdx] = React.useState(0);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setImgIdx(prev => (prev + 1) % heroImages1.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX / innerWidth) * 2 - 1;
        const y = (clientY / innerHeight) * 2 - 1;
        setMousePos({ x, y });
    };

    return (
        <section
            id="home"
            onMouseMove={handleMouseMove}
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-transparent pt-12"
        >
            {/* Background Video */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-[65%_center] opacity-20 scale-x-[-1]"
                >
                    <source src="hero/hero.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Animated gradient blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Blob 1 */}
                <motion.div
                    animate={{
                        x: [0, 60, 0],
                        y: [0, -40, 0],
                        scale: [1, 1.15, 1]
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: 'easeInOut'
                    }}
                    className="absolute -top-40 -left-40"
                >
                    <motion.div
                        animate={{
                            x: mousePos.x * 40,
                            y: mousePos.y * 40
                        }}
                        transition={{
                            type: 'spring', stiffness: 50, damping: 20
                        }}
                        className="w-[700px] h-[700px] rounded-full"
                        style={{ background: 'radial-gradient(circle, rgba(158,0,69,0.35) 0%, transparent 70%)' }}
                    />
                </motion.div>

                {/* Blob 2 */}
                <motion.div
                    animate={{
                        x: [0, -50, 0],
                        y: [0, 60, 0],
                        scale: [1, 1.2, 1]
                    }}
                    transition={{
                        duration: 22,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 3
                    }}
                    className="absolute -bottom-40 -right-40"
                >
                    <motion.div
                        animate={{
                            x: mousePos.x * -30,
                            y: mousePos.y * -30
                        }}
                        transition={{
                            type: 'spring', stiffness: 50, damping: 25
                        }}
                        className="w-[600px] h-[600px] rounded-full"
                        style={{ background: 'radial-gradient(circle, rgba(122,0,0,0.3) 0%, transparent 70%)' }}
                    />
                </motion.div>

                {/* Blob 3 */}
                <motion.div
                    animate={{
                        x: [0, 30, 0],
                        y: [0, 50, 0]
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 6
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                    <motion.div
                        animate={{
                            x: mousePos.x * 20,
                            y: mousePos.y * 20
                        }}
                        transition={{
                            type: 'spring', stiffness: 40, damping: 30
                        }}
                        className="w-[500px] h-[500px] rounded-full"
                        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)' }}
                    />
                </motion.div>

                {/* Noise overlay */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
                        backgroundRepeat: 'repeat', backgroundSize: '128px'
                    }}
                />
            </div>

            <div className="section-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Text Content */}
                <div className="lg:col-span-7 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-brand-gold text-[10px] uppercase tracking-[0.8em] font-sans block mb-4">
                            Est. 2014 • Coimbatore & Karur
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.05]"
                            style={{ color: '#F5EEE8' }}>
                            Every Soul <br />
                            <span className="italic font-light" style={{ color: 'rgba(245,238,232,0.65)' }}>
                                Has a Story.
                            </span>
                        </h1>
                    </motion.div>

                    {/* Horizontal Gold Line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.2, delay: 0.5 }}
                        className="origin-left w-20 h-[1px]"
                        style={{ background: '#D4AF37' }}
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="font-sans max-w-lg leading-relaxed tracking-wide text-xs md:text-sm"
                        style={{ color: 'rgba(245,238,232,0.55)' }}
                    >
                        Luxury wedding photography for couples who value authentic emotions and timeless artistry.
                        Capturing the heartbeat of Tamil Nadu ceremonies with cinematic excellence.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.65 }}
                        className="flex flex-col sm:flex-row items-center gap-6 pt-2"
                    >
                        <a href="#portfolio">
                            <button className="premium-button">Explore Gallery</button>
                        </a>
                        <a href="#contact"
                            className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-sans transition-colors"
                            style={{ color: 'rgba(245,238,232,0.55)' }}
                        >
                            <span className="group-hover:text-brand-gold transition-colors">Book Your Session</span>
                            <div className="w-10 h-[1px] transition-all group-hover:w-14"
                                style={{ background: '#9e0045' }} />
                        </a>
                    </motion.div>
                </div>

                {/* Stacked Images */}
                <div className="lg:col-span-5 relative h-[440px] md:h-[560px] mt-12 lg:mt-0">
                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-0 right-0 w-[80%] aspect-[3/4] z-20 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.8)]"
                        style={{ border: '4px solid #ffffffff' }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={heroImages1[imgIdx]}
                                src={heroImages1[imgIdx]}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1.05 }}
                                exit={{ opacity: 0, scale: 1 }}
                                transition={{ duration: 0.6, ease: 'easeInOut' }}
                                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0"
                                alt="Wedding Moment"
                            />
                        </AnimatePresence>
                        {/* Dark overlay tint */}
                        <div className="absolute inset-0 pointer-events-none"
                            style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(12,10,11,0.6))' }} />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute bottom-0 left-0 w-[55%] aspect-[4/5] z-30 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
                        style={{ border: '2px solid #ffffffff' }}
                    >
                        <img
                            src="hero/man.webp"
                            className="w-full h-full object-cover"
                            alt="Couple Portrait"
                        />
                    </motion.div>

                    {/* Decorative Ring */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                        className="absolute -bottom-6 right-6 w-20 h-20 rounded-full pointer-events-none z-0"
                        style={{ border: '1px solid rgba(212,175,55,0.2)' }}
                    />

                    {/* Gold border accent */}
                    <div className="absolute -top-4 -right-4 w-full h-full z-0 pointer-events-none"
                        style={{ border: '1px solid rgba(212,175,55,0.15)' }} />

                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.a
                href="#about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
            >
                <span className="text-[8px] uppercase tracking-[0.5em] group-hover:text-brand-gold transition-colors"
                    style={{ color: 'rgba(245,238,232,0.3)' }}>Discover</span>
                <ChevronDown size={14} className="text-brand-gold animate-bounce" />
            </motion.a>
        </section>
    );
};
