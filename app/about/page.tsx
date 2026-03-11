'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Target, Users, Award, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-20"
                    >
                        <h1 className="text-4xl md:text-6xl font-black mb-6">Our Legacy of <span className="text-primary italic">Excellence</span></h1>
                        <p className="text-secondary text-lg max-w-3xl mx-auto leading-relaxed">
                            Founded on the principles of innovation and character, Skyhawk Public School has been at the forefront of educational transformation for over two decades.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
                        <div className="relative">
                            <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl skew-y-3">
                                <img
                                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000"
                                    alt="Students"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold">Our Vision</h2>
                            <p className="text-secondary leading-relaxed">
                                We believe that education is not just about academic results, but about fostering critical thinking, empathy, and leadership. Our curriculum integrates cutting-edge technology with time-honored teaching methods.
                            </p>
                            <div className="grid grid-cols-1 gap-6">
                                {[
                                    { icon: <Target className="text-blue-500" />, title: 'Mission-Driven', desc: 'To nurture global citizens with strong moral foundations.' },
                                    { icon: <Award className="text-amber-500" />, title: 'Accredited', desc: 'Ranked top 10 for academic innovation in the region.' },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 p-6 bg-foreground/5 rounded-3xl border border-secondary/10">
                                        <div className="shrink-0">{item.icon}</div>
                                        <div>
                                            <h4 className="font-bold mb-1">{item.title}</h4>
                                            <p className="text-sm text-secondary">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary/5 rounded-[80px] p-12 md:p-20 border border-primary/10 relative overflow-hidden text-center">
                        <h2 className="text-3xl md:text-5xl font-black mb-12">Meet Our Statistics</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { label: 'Active Students', value: '2,500+' },
                                { label: 'Licensed Teachers', value: '180+' },
                                { label: 'Success Rate', value: '99%' },
                                { label: 'Founded Year', value: '2004' },
                            ].map((stat, i) => (
                                <div key={i}>
                                    <h3 className="text-4xl md:text-5xl font-black text-primary mb-2">{stat.value}</h3>
                                    <p className="text-xs font-bold uppercase tracking-widest text-secondary">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
