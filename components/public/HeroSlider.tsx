'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const slides = [
    {
        image: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=2000',
        title: 'Excellence in Education',
        desc: 'Empowering minds with modern technology and visionary teaching.',
        accent: 'border-primary text-primary'
    },
    {
        image: 'https://images.unsplash.com/photo-1523050335392-93851179ae22?auto=format&fit=crop&q=80&w=2000',
        title: 'State-of-the-Art Campus',
        desc: 'Learn in an environment designed for inspiration and performance.',
        accent: 'border-purple-500 text-purple-500'
    },
    {
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=2000',
        title: 'Global Opportunities',
        desc: 'Preparing students for leadership on an international stage.',
        accent: 'border-emerald-500 text-emerald-500'
    }
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const next = () => setCurrent((current + 1) % slides.length);
    const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

    return (
        <div className="relative h-[100vh] w-full overflow-hidden bg-black">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                >
                    <div className="absolute inset-0 bg-black/50 z-10" />
                    <Image
                        src={slides[current].image}
                        alt={slides[current].title}
                        fill
                        className="object-cover"
                        priority={current === 0}
                    />

                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center">
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="max-w-4xl"
                        >
                            <span className={`px-4 py-1.5 rounded-full border-2 text-xs font-black uppercase tracking-[0.2em] mb-6 inline-block bg-white/5 backdrop-blur-md ${slides[current].accent}`}>
                                Skyhawk Scholastic
                            </span>
                            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter">
                                {slides[current].title}
                            </h1>
                            <p className="text-lg md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
                                {slides[current].desc}
                            </p>
                            <div className="flex flex-wrap justify-center gap-6">
                                <Link href="/admissions" className="px-10 py-5 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2">
                                    Enrol Now <ArrowRight size={20} />
                                </Link>
                                <Link href="/about" className="px-10 py-5 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl font-black hover:bg-white/20 transition-all">
                                    Discover More
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute bottom-12 right-12 z-30 flex gap-4">
                <button onClick={prev} className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center text-white hover:bg-primary transition-all">
                    <ChevronLeft size={24} />
                </button>
                <button onClick={next} className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center text-white hover:bg-primary transition-all">
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Dots */}
            <div className="absolute left-12 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`w-1 transition-all duration-500 rounded-full ${current === i ? 'h-12 bg-primary' : 'h-6 bg-white/30'}`}
                    />
                ))}
            </div>
        </div>
    );
}
