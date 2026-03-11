'use client';

import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import dynamic from 'next/dynamic';
import Image from 'next/image';

const HeroSlider = dynamic(() => import('@/components/public/HeroSlider'), {
    ssr: false,
    loading: () => <div className="h-screen bg-foreground/5 animate-pulse" />
});

import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, ShieldCheck, Zap, Star } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <HeroSlider />

            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-40">
                        <div>
                            <span className="text-primary font-black uppercase tracking-widest text-xs mb-4 block">About Skyhawk</span>
                            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Beyond Education, <br /><span className="text-secondary italic font-normal">Towards Leadership.</span></h2>
                            <p className="text-secondary text-lg mb-10 leading-relaxed">
                                Our institution provides an environment where every student can discover their passion. We blend academic rigor with creative exploration through our award-winning curriculum.
                            </p>
                            <div className="grid grid-cols-2 gap-8 mb-12">
                                <div>
                                    <h4 className="text-3xl font-black text-primary mb-1">15+</h4>
                                    <p className="text-xs font-bold uppercase tracking-widest text-secondary">Years of Excellence</p>
                                </div>
                                <div>
                                    <h4 className="text-3xl font-black text-primary mb-1">50+</h4>
                                    <p className="text-xs font-bold uppercase tracking-widest text-secondary">Global Awards</p>
                                </div>
                            </div>
                            <Link href="/about" className="group text-lg font-bold flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                                Learn More About Us <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-primary/10 rounded-[100px] overflow-hidden rotate-3 shadow-2xl relative z-10">
                                <Image
                                    src="https://images.unsplash.com/photo-1544391682-17dd1f8102ff?auto=format&fit=crop&q=80&w=1000"
                                    fill
                                    className="object-cover -rotate-3 scale-110"
                                    alt="School Atmosphere"
                                    priority={false}
                                />
                            </div>
                            <div className="absolute -inset-10 bg-secondary/5 rounded-[120px] -rotate-6 -z-10" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <Users />, title: "Student Excellence", desc: "Holistic development focused on character and competence." },
                            { icon: <BookOpen />, title: "Digital Curriculum", desc: "Interactive learning models powered by latest AI and VR." },
                            { icon: <ShieldCheck />, title: "Safe Environment", desc: "World-class security and a culture of mutual respect." },
                        ].map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-10 rounded-[48px] bg-background/50 backdrop-blur-sm border border-secondary/10 hover:border-primary/50 transition-all hover:shadow-2xl hover:-translate-y-2 group cursor-pointer"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-foreground/5 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                                    {f.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                                <p className="text-secondary leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-32 px-6 bg-foreground/[0.02]">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-black mb-20 uppercase tracking-tighter italic">Trusted by <span className="text-primary not-italic">Parents</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                        {[
                            { name: "Sarah J.", role: "Parent of Grade 10 Student", text: "The transformation in my son's confidence since joining Skyhawk is remarkable." },
                            { name: "Mike R.", role: "Parent of Grade 6 Student", text: "The teacher-student ratio ensures my daughter gets personalized attention." },
                            { name: "Linda W.", role: "Alumni Parent", text: "Skyhawk provided the foundation that helped my kids succeed in top universities." },
                        ].map((t, i) => (
                            <div key={i} className="p-10 bg-background border border-secondary/10 rounded-[48px] shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                                <div className="flex gap-1 text-amber-500 mb-6">
                                    {[1, 2, 3, 4, 5].map(j => <Star key={j} size={16} fill="currentColor" />)}
                                </div>
                                <p className="text-lg font-medium italic mb-8 leading-relaxed">"{t.text}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/20 rounded-full" />
                                    <div>
                                        <h4 className="font-bold text-sm">{t.name}</h4>
                                        <p className="text-xs text-secondary font-bold uppercase">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-40 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-5xl md:text-7xl font-black mb-10 leading-tight">Ready to join the <span className="text-primary">Skyhawk family?</span></h2>
                    <p className="text-secondary text-xl mb-12 max-w-2xl mx-auto">
                        Admissions represent the first step on a journey that will shape the rest of your child's life.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <Link href="/login" className="px-10 py-5 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                            Apply for Admission
                        </Link>
                        <Link href="/contact" className="px-10 py-5 bg-foreground/5 border border-secondary/10 rounded-2xl font-bold hover:bg-foreground/10 transition-colors">
                            Contact Office
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
