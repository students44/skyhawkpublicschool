'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function LoadingSpinner() {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md">
            <div className="flex flex-col items-center gap-6">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="p-4 bg-primary rounded-2xl text-white shadow-2xl shadow-primary/30"
                >
                    <GraduationCap size={48} />
                </motion.div>

                <div className="flex flex-col items-center">
                    <h2 className="text-2xl font-black tracking-tighter uppercase italic text-primary">SkyHawk</h2>
                    <div className="flex gap-1 mt-2">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    delay: i * 0.2
                                }}
                                className="w-2 h-2 rounded-full bg-primary"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
