import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export const AnimatedBackground: React.FC = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring configs — all hooks called at top level
    const springConfig1 = { damping: 80, stiffness: 300 };
    const smoothX = useSpring(mouseX, springConfig1);
    const smoothY = useSpring(mouseY, springConfig1);

    const springConfig2 = { damping: 40, stiffness: 150 };
    const smoothX2 = useSpring(mouseX, springConfig2);
    const smoothY2 = useSpring(mouseY, springConfig2);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            mouseX.set(clientX - window.innerWidth / 2);
            mouseY.set(clientY - window.innerHeight / 2);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0C0A0B]">
            {/* Blob 1 - Maroon */}
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -100, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
                <motion.div
                    style={{
                        x: smoothX,
                        y: smoothY,
                        background: 'radial-gradient(circle, rgba(158,0,69,0.15) 0%, transparent 70%)',
                    }}
                    className="w-[120vw] h-[120vw] blur-[120px]"
                />
            </motion.div>

            {/* Blob 2 - Gold */}
            <motion.div
                animate={{
                    x: [0, -80, 0],
                    y: [0, 80, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2"
            >
                <motion.div
                    style={{
                        x: smoothX2,
                        y: smoothY2,
                        background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)',
                    }}
                    className="w-[80vw] h-[80vw] blur-[100px]"
                />
            </motion.div>
        </div>
    );
};
