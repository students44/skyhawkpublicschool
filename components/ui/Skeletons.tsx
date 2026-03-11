'use client';

import React from 'react';

export const CardSkeleton = () => (
    <div className="p-6 bg-background/50 border border-secondary/10 rounded-[32px] animate-pulse">
        <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10" />
            <div className="w-16 h-6 rounded-lg bg-secondary/10" />
        </div>
        <div className="h-4 bg-secondary/10 rounded w-1/2 mb-2" />
        <div className="h-8 bg-secondary/10 rounded w-1/4" />
    </div>
);

export const TableRowSkeleton = () => (
    <tr className="animate-pulse">
        <td className="px-8 py-5">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10" />
                <div className="space-y-2">
                    <div className="h-4 bg-secondary/10 rounded w-24" />
                    <div className="h-3 bg-secondary/10 rounded w-32" />
                </div>
            </div>
        </td>
        <td className="px-8 py-5">
            <div className="space-y-2">
                <div className="h-4 bg-secondary/10 rounded w-20" />
                <div className="h-3 bg-secondary/10 rounded w-16" />
            </div>
        </td>
        <td className="px-8 py-5">
            <div className="h-6 bg-secondary/10 rounded-full w-16" />
        </td>
        <td className="px-8 py-5">
            <div className="h-4 bg-secondary/10 rounded w-24" />
        </td>
        <td className="px-8 py-5"></td>
    </tr>
);

export const ChartSkeleton = () => (
    <div className="p-8 bg-background/50 border border-secondary/10 rounded-[40px] animate-pulse">
        <div className="h-6 bg-secondary/10 rounded w-1/4 mb-8" />
        <div className="h-[300px] bg-secondary/5 rounded-2xl" />
    </div>
);
