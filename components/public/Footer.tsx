'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-background border-t border-secondary/10 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-6">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="p-2 bg-primary rounded-xl text-white">
                            <GraduationCap size={24} />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Skyhawk <span className="text-primary font-black uppercase text-sm align-top">Public</span></span>
                    </Link>
                    <p className="text-secondary text-sm leading-relaxed">
                        Empowering the next generation with modern education, state-of-the-art facilities, and a visionary approach to learning.
                    </p>
                    <div className="flex gap-4">
                        <button className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"><Facebook size={18} /></button>
                        <button className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"><Twitter size={18} /></button>
                        <button className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"><Instagram size={18} /></button>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Quick Links</h4>
                    <ul className="space-y-4">
                        <li><Link href="/about" className="text-secondary hover:text-primary text-sm font-medium transition-colors">About Our School</Link></li>
                        <li><Link href="/academic" className="text-secondary hover:text-primary text-sm font-medium transition-colors">Academic Programs</Link></li>
                        <li><Link href="/admissions" className="text-secondary hover:text-primary text-sm font-medium transition-colors">Admissions</Link></li>
                        <li><Link href="/contact" className="text-secondary hover:text-primary text-sm font-medium transition-colors">Contact Support</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Support</h4>
                    <ul className="space-y-4">
                        <li><Link href="/faq" className="text-secondary hover:text-primary text-sm font-medium transition-colors">Help Center</Link></li>
                        <li><Link href="/privacy" className="text-secondary hover:text-primary text-sm font-medium transition-colors">Privacy Policy</Link></li>
                        <li><Link href="/terms" className="text-secondary hover:text-primary text-sm font-medium transition-colors">Terms of Service</Link></li>
                    </ul>
                </div>

                <div className="space-y-6">
                    <h4 className="font-bold mb-4">Contact Info</h4>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-secondary">
                            <MapPin size={18} className="text-primary shrink-0" />
                            <span className="text-sm">District Buner P/O Pirbaba Pacha kaly</span>
                        </div>
                        <div className="flex items-center gap-3 text-secondary">
                            <Phone size={18} className="text-primary shrink-0" />
                            <span className="text-sm">+92 3369773005</span>
                        </div>
                        <div className="flex items-center gap-3 text-secondary">
                            <Mail size={18} className="text-primary shrink-0" />
                            <span className="text-sm">muneebtech005@gmail.com</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-secondary/5 text-center">
                <p className="text-xs text-secondary font-medium">
                    © {new Date().getFullYear()} Skyhawk Public School. All rights reserved. Premium Education for a Global Future.
                </p>
            </div>
        </footer>
    );
}
