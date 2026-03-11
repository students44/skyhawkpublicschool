'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, DollarSign, Download, Clock, CheckCircle } from 'lucide-react';

export default function StudentFeesPage() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold">Fee Status</h2>
                    <p className="text-secondary">View your payment history and pending dues.</p>
                </div>
                <button className="px-6 py-3 bg-primary text-white rounded-2xl font-bold flex items-center gap-2">
                    <CreditCard size={20} /> Pay Now
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px]">
                    <p className="text-secondary text-sm font-medium mb-1">Total Outstanding</p>
                    <h3 className="text-4xl font-bold text-red-500">$1,200</h3>
                    <div className="mt-4 flex items-center gap-2 text-xs font-bold text-amber-500 bg-amber-500/10 px-3 py-1 rounded-lg w-fit">
                        <Clock size={14} /> DUE IN 5 DAYS
                    </div>
                </div>
                <div className="p-8 bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px]">
                    <p className="text-secondary text-sm font-medium mb-1">Total Paid (This Year)</p>
                    <h3 className="text-4xl font-bold text-emerald-500">$8,500</h3>
                    <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-lg w-fit">
                        <CheckCircle size={14} /> NO PENDING FINES
                    </div>
                </div>
            </div>

            <div className="bg-background/50 backdrop-blur-sm border border-secondary/10 rounded-[40px] overflow-hidden">
                <div className="p-8 pb-0">
                    <h3 className="text-xl font-bold">Payment History</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary/10">
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Description</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Date</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Amount</th>
                                <th className="px-8 py-5 text-sm font-bold text-secondary uppercase tracking-wider">Status</th>
                                <th className="px-8 py-5"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/5">
                            {[
                                { desc: 'Tuition Fee - Quarter 2', date: 'Jan 15, 2026', amount: '$4,500', status: 'paid' },
                                { desc: 'Library Charges', date: 'Jan 10, 2026', amount: '$50', status: 'paid' },
                                { desc: 'Tuition Fee - Quarter 3', date: 'Apr 15, 2026', amount: '$4,500', status: 'upcoming' },
                            ].map((fee, i) => (
                                <tr key={i} className="hover:bg-foreground/[0.02] transition-colors">
                                    <td className="px-8 py-5 font-bold">{fee.desc}</td>
                                    <td className="px-8 py-5 text-secondary">{fee.date}</td>
                                    <td className="px-8 py-5 font-bold">{fee.amount}</td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${fee.status === 'paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-secondary/10 text-secondary'}`}>
                                            {fee.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="p-2 hover:bg-primary/10 rounded-xl transition-colors text-primary"><Download size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
