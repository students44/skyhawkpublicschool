'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-12"
                        >
                            <div>
                                <h1 className="text-5xl font-black mb-6 italic">Let's <span className="text-primary not-italic">Connect</span></h1>
                                <p className="text-secondary text-lg leading-relaxed max-w-md">
                                    Have questions about admissions or our curriculum? Our team is here to guide you through the journey.
                                </p>
                            </div>

                            <div className="space-y-8">
                                {[
                                    { icon: <Mail />, label: 'Email Us', value: 'admissions@skyhawkpublic.edu' },
                                    { icon: <Phone />, label: 'Call Us', value: '+1 (555) 888-2345' },
                                    { icon: <MapPin />, label: 'Visit Us', value: 'Academic Park, Silicon Valley, CA' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-6 group">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-secondary">{item.label}</p>
                                            <p className="text-lg font-bold">{item.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="h-64 rounded-3xl bg-foreground/5 border border-secondary/10 overflow-hidden relative">
                                <div className="absolute inset-0 flex items-center justify-center text-secondary font-bold text-sm">
                                    [ Interactive Map Integration Coming Soon ]
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-10 bg-background/50 backdrop-blur-xl border border-secondary/10 rounded-[60px] shadow-2xl relative"
                        >
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-[60px] -z-10" />

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase ml-2 text-secondary">Full Name</label>
                                        <input type="text" placeholder="John Doe" className="w-full bg-foreground/5 border border-secondary/10 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase ml-2 text-secondary">Email Address</label>
                                        <input type="email" placeholder="john@example.com" className="w-full bg-foreground/5 border border-secondary/10 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase ml-2 text-secondary">Subject</label>
                                    <select className="w-full bg-foreground/5 border border-secondary/10 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all appearance-none cursor-pointer">
                                        <option>Admissions Inquiry</option>
                                        <option>General Support</option>
                                        <option>Visit Request</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase ml-2 text-secondary">Message</label>
                                    <textarea rows={5} placeholder="How can we help you?" className="w-full bg-foreground/5 border border-secondary/10 rounded-2xl px-6 py-4 focus:border-primary outline-none transition-all resize-none"></textarea>
                                </div>
                                <button className="w-full py-5 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/30 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all">
                                    Send Message <Send size={20} />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
