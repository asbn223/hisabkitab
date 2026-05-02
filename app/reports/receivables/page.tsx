'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface AgingRow {
    customer: string;
    pan: string;
    total_due: number;
    current: number;
    days_1_30: number;
    days_31_60: number;
    days_61_90: number;
    over_90: number;
}

const mockAging: AgingRow[] = [
    { customer: 'ABC Traders Pvt Ltd',      pan: '302111001', total_due: 113000,  current: 113000, days_1_30: 0,     days_31_60: 0,    days_61_90: 0,    over_90: 0      },
    { customer: 'Global Tech Solutions',    pan: '302222002', total_due: 230000,  current: 0,      days_1_30: 230000,days_31_60: 0,    days_61_90: 0,    over_90: 0      },
    { customer: 'XYZ Electronics',         pan: '302333003', total_due: 67500,   current: 0,      days_1_30: 0,     days_31_60: 67500,days_61_90: 0,    over_90: 0      },
    { customer: 'Mountain Enterprises',    pan: '302444004', total_due: 45000,   current: 0,      days_1_30: 0,     days_31_60: 45000,days_61_90: 0,    over_90: 0      },
    { customer: 'Sunrise Trading Co.',     pan: '302555005', total_due: 89000,   current: 0,      days_1_30: 0,     days_31_60: 0,    days_61_90: 89000,over_90: 0      },
    { customer: 'Nepal Tech Hub',          pan: '302666006', total_due: 178000,  current: 0,      days_1_30: 0,     days_31_60: 0,    days_61_90: 0,    over_90: 178000 },
    { customer: 'Summit Solutions Pvt',    pan: '302777007', total_due: 34280,   current: 34280,  days_1_30: 0,     days_31_60: 0,    days_61_90: 0,    over_90: 0      },
];

const fmt = (v: number) => v === 0 ? '—' : `Rs ${v.toLocaleString('en-NP', { minimumFractionDigits: 0 })}`;
const fmtFull = (v: number) => `Rs ${v.toLocaleString('en-NP', { minimumFractionDigits: 2 })}`;

const getWorstBucket = (row: AgingRow) => {
    if (row.over_90 > 0)     return 'critical';
    if (row.days_61_90 > 0)  return 'high';
    if (row.days_31_60 > 0)  return 'medium';
    return 'current';
};

const riskConfig = {
    critical: { label: '90+ Days', color: 'bg-red-100 text-red-700' },
    high:     { label: '61-90 Days', color: 'bg-orange-100 text-orange-700' },
    medium:   { label: '31-60 Days', color: 'bg-amber-100 text-amber-700' },
    current:  { label: 'Current',    color: 'bg-green-100 text-green-700' },
};

export default function ReceivablesAgingPage() {
    const [asOf, setAsOf] = useState('');

    const totals = {
        total_due:  mockAging.reduce((s, r) => s + r.total_due, 0),
        current:    mockAging.reduce((s, r) => s + r.current, 0),
        days_1_30:  mockAging.reduce((s, r) => s + r.days_1_30, 0),
        days_31_60: mockAging.reduce((s, r) => s + r.days_31_60, 0),
        days_61_90: mockAging.reduce((s, r) => s + r.days_61_90, 0),
        over_90:    mockAging.reduce((s, r) => s + r.over_90, 0),
    };

    const overdueTotal = totals.days_1_30 + totals.days_31_60 + totals.days_61_90 + totals.over_90;

    return (
        <AppLayout>
            <PageHeader
                title="Receivables Aging"
                description="Accounts receivable breakdown by overdue period"
                children={<Button variant="outline"><Download className="h-4 w-4 mr-2" /> Export</Button>}
            />

            <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">As of:</label>
                    <input type="date" className="border border-input rounded-lg px-3 py-1.5 text-sm bg-background" value={asOf} onChange={e => setAsOf(e.target.value)} />
                </div>
            </div>

            {/* Bucket summary */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                {[
                    { label: 'Current',     value: totals.current,    color: 'text-green-600',  bg: 'bg-green-50' },
                    { label: '1–30 Days',   value: totals.days_1_30,  color: 'text-amber-600',  bg: 'bg-amber-50' },
                    { label: '31–60 Days',  value: totals.days_31_60, color: 'text-orange-600', bg: 'bg-orange-50' },
                    { label: '61–90 Days',  value: totals.days_61_90, color: 'text-red-500',    bg: 'bg-red-50' },
                    { label: '90+ Days',    value: totals.over_90,    color: 'text-red-700',    bg: 'bg-red-100' },
                ].map(b => (
                    <Card key={b.label}>
                        <CardContent className={`pt-5 ${b.bg} rounded-xl`}>
                            <p className="text-xs text-muted-foreground mb-1">{b.label}</p>
                            <p className={`text-lg font-bold ${b.color}`}>{fmtFull(b.value)}</p>
                            <p className="text-xs text-muted-foreground">{totals.total_due > 0 ? ((b.value / totals.total_due) * 100).toFixed(0) : 0}%</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {overdueTotal > 0 && (
                <div className="flex items-center gap-2 bg-red-50 text-red-700 border border-red-200 rounded-lg px-4 py-3 mb-4 text-sm">
                    <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                    <span><strong>{fmtFull(overdueTotal)}</strong> is overdue across {mockAging.filter(r => r.days_1_30 + r.days_31_60 + r.days_61_90 + r.over_90 > 0).length} customers.</span>
                </div>
            )}

            {/* Aging table */}
            <div className="rounded-lg border border-border overflow-x-auto bg-card">
                <table className="w-full text-sm min-w-[900px]">
                    <thead className="bg-muted/50">
                    <tr>
                        <th className="text-left px-4 py-3 font-semibold">Customer</th>
                        <th className="text-left px-4 py-3 font-semibold">PAN</th>
                        <th className="text-left px-4 py-3 font-semibold">Risk</th>
                        <th className="text-right px-4 py-3 font-semibold">Total Due</th>
                        <th className="text-right px-4 py-3 font-semibold">Current</th>
                        <th className="text-right px-4 py-3 font-semibold">1–30 Days</th>
                        <th className="text-right px-4 py-3 font-semibold">31–60 Days</th>
                        <th className="text-right px-4 py-3 font-semibold">61–90 Days</th>
                        <th className="text-right px-4 py-3 font-semibold">90+ Days</th>
                    </tr>
                    </thead>
                    <tbody>
                    {mockAging.map((row, i) => {
                        const risk = getWorstBucket(row);
                        const cfg  = riskConfig[risk];
                        return (
                            <tr key={i} className="border-t border-border hover:bg-muted/10">
                                <td className="px-4 py-2 font-medium">{row.customer}</td>
                                <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{row.pan}</td>
                                <td className="px-4 py-2"><Badge className={`${cfg.color} text-xs`}>{cfg.label}</Badge></td>
                                <td className="px-4 py-2 text-right font-mono font-semibold">{fmtFull(row.total_due)}</td>
                                <td className="px-4 py-2 text-right font-mono text-green-600">{fmt(row.current)}</td>
                                <td className="px-4 py-2 text-right font-mono text-amber-600">{fmt(row.days_1_30)}</td>
                                <td className="px-4 py-2 text-right font-mono text-orange-600">{fmt(row.days_31_60)}</td>
                                <td className="px-4 py-2 text-right font-mono text-red-500">{fmt(row.days_61_90)}</td>
                                <td className="px-4 py-2 text-right font-mono text-red-700 font-semibold">{fmt(row.over_90)}</td>
                            </tr>
                        );
                    })}
                    {/* Totals row */}
                    <tr className="border-t-2 border-border bg-muted/50">
                        <td colSpan={3} className="px-4 py-3 font-bold">Total</td>
                        <td className="px-4 py-3 text-right font-mono font-bold">{fmtFull(totals.total_due)}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-green-600">{fmtFull(totals.current)}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-amber-600">{fmtFull(totals.days_1_30)}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-orange-600">{fmtFull(totals.days_31_60)}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-red-500">{fmtFull(totals.days_61_90)}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-red-700">{fmtFull(totals.over_90)}</td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}